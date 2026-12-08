import assert from 'node:assert/strict'
import { randomUUID } from 'node:crypto'
import { writeFile } from 'node:fs/promises'
import { createServer } from 'node:http'
import { createRequire } from 'node:module'

const apiSrc = new URL('../../../../../apps/api/src/', import.meta.url)
const require = createRequire(new URL('../package.json', apiSrc))
const { exportJWK, generateKeyPair, SignJWT } = require('jose')
const { privateKey, publicKey } = await generateKeyPair('RS256')
const kid = 'qa-billing-assistant'
const jwk = { ...(await exportJWK(publicKey)), kid, alg: 'RS256', use: 'sig' }
const realm = 'isolated-qa-billing'
let issuer
const identity = createServer((request, response) => {
  response.setHeader('content-type', 'application/json')
  if (request.url === `/realms/${realm}/.well-known/openid-configuration`) {
    response.end(JSON.stringify({ issuer, jwks_uri: `${issuer}/certs` }))
  } else if (request.url === `/realms/${realm}/certs`) {
    response.end(JSON.stringify({ keys: [jwk] }))
  } else {
    response.writeHead(404).end()
  }
})

function listen(server) {
  return new Promise((resolve, reject) => {
    server.once('error', reject)
    server.listen(0, '127.0.0.1', () => resolve(`http://127.0.0.1:${server.address().port}`))
  })
}

const result = { startedAt: new Date().toISOString(), database: 'rbac_audit', cases: [] }
const dbUrl = 'postgresql://postgres@127.0.0.1:55463/rbac_audit'
const exerciseAssistant = process.argv.includes('--assistant-no-provider')
const exerciseExpiry = process.argv.includes('--expire-trial')
let pool
let server
try {
  const identityOrigin = await listen(identity)
  issuer = `${identityOrigin}/realms/${realm}`
  Object.assign(process.env, {
    NODE_ENV: 'test', APP_ENV: 'dev', RAILWAY_ENVIRONMENT: 'qa-isolated',
    SKIP_RAILWAY_ENV_FILE: '1', SUPPLIFY_DATABASE_URL: dbUrl, DATABASE_URL: dbUrl,
    DATABASE_MIGRATION_URL: dbUrl, DATABASE_PRIVATE_URL: dbUrl, DATABASE_SSL: 'false',
    DATABASE_POOL_MAX: '4',
    REDIS_URL: ' ', REDIS_PUBLIC_URL: ' ', CRONS_ENABLED: 'false',
    EMAIL_ENABLED: 'false', EMAIL_LOG_ONLY: 'true', WHATSAPP_ENABLED: 'false',
    AI_ENABLED: String(exerciseAssistant), AI_PROVIDER: 'qa-unconfigured', OPENAI_API_KEY: '',
    VAPID_PRIVATE_KEY: '', VAPID_PUBLIC_KEY: '',
    PAYMENTS_MODE: 'mock', BILLING_GATEWAY: 'stub', STRIPE_SECRET_KEY: '', PAYMENTS_SECRET_KEY: '',
    RATE_LIMIT_ENABLED: 'false', KEYCLOAK_BASE_URL: identityOrigin,
    KEYCLOAK_PUBLIC_URL: identityOrigin, KEYCLOAK_URL: identityOrigin, KEYCLOAK_REALM: realm,
    KEYCLOAK_CLIENT_ID: 'supplify-web', AUTH_EMAIL_OTP_ENABLED: 'false',
    COOKIE_SECURE: 'false', SESSION_SECRET: randomUUID(), JWT_SECRET: randomUUID(),
    IMPERSONATION_SECRET: randomUUID(), STORAGE_ENDPOINT: 'http://127.0.0.1:59999',
    S3_ENDPOINT: 'http://127.0.0.1:59999', WEB_ORIGIN: 'http://127.0.0.1:59998',
    WEB_ORIGINS: 'http://127.0.0.1:59998', LOG_LEVEL: 'error',
  })
  const { config } = await import(new URL('config/env.js', apiSrc))
  assert.equal(config.DATABASE_URL, dbUrl)
  assert.equal(config.DATABASE_MIGRATION_URL, dbUrl)
  assert.ok(!config.REDIS_URL && !config.EMAIL_ENABLED)
  assert.equal(config.AI_ENABLED, exerciseAssistant)
  const { getAiProvider } = await import(new URL('lib/ai/index.js', apiSrc))
  assert.equal(getAiProvider(), null)
  assert.equal(config.PAYMENTS_MODE, 'mock')
  assert.equal(config.BILLING_GATEWAY, 'stub')
  const db = await import(new URL('lib/db.js', apiSrc))
  pool = db.pool
  const { rows: [actual] } = await pool.query('SELECT current_database() AS name, inet_server_port() AS port, current_setting(\'server_version\') AS version')
  assert.equal(actual.name, 'rbac_audit')
  assert.equal(actual.port, 55463)
  assert.match(actual.version, /^16\./)
  result.postgres = actual.version
  const { getBillingGateway } = await import(new URL('lib/billing/gateway-registry.js', apiSrc))
  assert.equal(getBillingGateway().id, 'stub')
  const { assignOwnerRoleForUser } = await import(new URL('lib/tenant-roles.js', apiSrc))
  const { requiredRegistrationDocuments, LEGAL_PACK_VERSION } = await import(new URL('lib/legal-documents.js', apiSrc))
  const run = randomUUID()

  async function makeFixture(type, suffix, code) {
    const table = type.toLowerCase()
    const slug = `qa-billing-${table}-${suffix}-${run}`
    const email = `${slug}@qa.invalid`
    const { rows: [org] } = await pool.query(
      `INSERT INTO ${table}_organizations(name,slug) VALUES($1,$1) RETURNING id`, [slug],
    )
    const { rows: [tenant] } = await pool.query(
      `INSERT INTO ${table}(name,slug,organization_id,is_main_branch,contact_email,subscription_tier)
       VALUES($1,$1,$2,true,$3,$4) RETURNING id`, [slug, org.id, email, code.toUpperCase()],
    )
    const { rows: [user] } = await pool.query(
      `INSERT INTO app_user(keycloak_sub,email,display_name,role) VALUES($1,$2,$1,$3) RETURNING id`,
      [slug, email, type],
    )
    await assignOwnerRoleForUser(user.id, tenant.id, type)
    await pool.query(
      `INSERT INTO subscription(tenant_id,tenant_type,plan_id,plan_name,status,current_period_start,current_period_end)
       SELECT $1,$2,id,name,'ACTIVE',now(),now()+interval '30 days'
       FROM subscription_plan WHERE tenant_type=$2 AND code=$3 AND is_active=true`,
      [tenant.id, type, code],
    )
    for (const document of requiredRegistrationDocuments(type)) {
      await pool.query(
        `INSERT INTO legal_acceptance(user_id,tenant_id,tenant_type,context,document_slug,document_version)
         VALUES($1,$2,$3,'registration',$4,$5)`,
        [user.id, tenant.id, type, document, LEGAL_PACK_VERSION],
      )
    }
    const token = await new SignJWT({ email, email_verified: true, typ: 'Bearer', azp: 'supplify-web' })
      .setProtectedHeader({ alg: 'RS256', kid }).setSubject(slug).setIssuer(issuer)
      .setAudience('supplify-web').setIssuedAt().setExpirationTime('20m').sign(privateKey)
    return { id: tenant.id, type, token }
  }

  const restaurant = await makeFixture('RESTAURANT', 'growth', 'silver')
  const supplier = await makeFixture('SUPPLIER', 'growth', 'gold')
  const { createApp } = await import(new URL('app.js', apiSrc))
  const { markStartupMigrationsReady } = await import(new URL('lib/startup-readiness.js', apiSrc))
  markStartupMigrationsReady()
  server = createServer(createApp())
  const base = await listen(server)

  async function req(path, user, method = 'GET', body, session = 'bearer') {
    const authentication = !user ? {} : session === 'cookie'
      ? { cookie: `access_token=${user.token}` }
      : { authorization: `Bearer ${user.token}` }
    const response = await fetch(base + path, {
      method, redirect: 'error',
      headers: {
        ...authentication,
        ...(body ? { 'content-type': 'application/json' } : {}),
      },
      ...(body ? { body: JSON.stringify(body) } : {}),
    })
    const envelope = await response.json()
    return { status: response.status, data: envelope.data, error: envelope.error?.name ?? null }
  }

  async function check(name, runCase) {
    try {
      const observed = await runCase()
      result.cases.push({ name, status: 'PASS', observed })
    } catch (error) {
      result.cases.push({ name, status: 'FAIL', error: error.message, actual: error.actual, expected: error.expected })
    }
  }

  async function plan(type, code) {
    const { rows } = await pool.query(
      'SELECT id FROM subscription_plan WHERE tenant_type=$1 AND code=$2 AND is_active=true',
      [type, code],
    )
    assert.equal(rows.length, 1)
    return rows[0].id
  }

  async function state(user) {
    const { rows: [row] } = await pool.query(
      `SELECT sp.code, s.status, s.free_sandbox_expires_at > now() AS trial_active,
          s.free_sandbox_expires_at AS trial_end,
          (SELECT count(*)::int FROM billing_invoice i WHERE i.tenant_id=s.tenant_id AND i.status='PAID') AS paid,
          (SELECT count(*)::int FROM billing_invoice i WHERE i.tenant_id=s.tenant_id AND i.status='OPEN') AS open,
          (SELECT count(*)::int FROM billing_payment p WHERE p.tenant_id=s.tenant_id AND p.status='SUCCEEDED') AS succeeded,
          (SELECT count(*)::int FROM billing_event e WHERE e.tenant_id=s.tenant_id AND e.event_type='payment.succeeded') AS charge_events
       FROM subscription s JOIN subscription_plan sp ON sp.id=s.plan_id WHERE s.tenant_id=$1`,
      [user.id],
    )
    return row
  }

  const restaurantScale = await plan('RESTAURANT', 'platinum')
  const restaurantFree = await plan('RESTAURANT', 'free')
  await check('Public plan matrix and current tier', async () => {
    const actualMatrix = {}
    for (const user of [restaurant, supplier]) {
      const response = await req('/api/subscriptions/plans', user)
      assert.equal(response.status, 200, response.error)
      assert.equal(response.data.plans.filter((p) => p.current_plan).length, 1)
      actualMatrix[user.type] = response.data.plans.filter((p) => (
        ['free', 'silver', 'gold', 'platinum'].includes(p.code)
      )).map((p) => ({
        code: p.code, name: p.display_name, monthly: Number(p.price_per_month), yearly: Number(p.price_per_year),
        assistant: p.features.ai_assistant === true, current: p.current_plan,
      }))
    }
    result.planMatrix = actualMatrix
    assert.deepEqual(actualMatrix.RESTAURANT.map((p) => [p.code,p.monthly,p.yearly,p.assistant,p.current]), [
      ['silver',49,490,false,true], ['gold',149,1490,false,false], ['platinum',349,3490,true,false],
    ])
    assert.deepEqual(actualMatrix.SUPPLIER.map((p) => [p.code,p.monthly,p.yearly,p.assistant,p.current]), [
      ['gold',149,1490,false,true], ['platinum',349,3490,true,false],
    ])
    return actualMatrix
  })

  await check('Assistant authentication and plan gates', async () => {
    const anonymous = await req('/api/assistant/capabilities')
    const rest = await req('/api/assistant/capabilities', restaurant)
    const sup = await req('/api/assistant/capabilities', supplier)
    assert.deepEqual([anonymous.status, rest.status, sup.status], [401,403,403])
    return { anonymous: anonymous.status, restaurantGrowth: rest.status, supplierGrowth: sup.status }
  })

  const add = await req('/api/billing/payment-methods', restaurant, 'POST', {
    type: 'BANK_ACCOUNT', card: { accountLast4: '4242', bankName: 'QA Stub' },
  })
  result.paymentMethod = { status: add.status, provider: add.data?.paymentMethod?.provider, error: add.error }
  assert.equal(add.status, 201, add.error)
  assert.equal(add.data.paymentMethod.provider, 'stub')
  const payload = {
    planId: restaurantScale, billingCycle: 'MONTHLY',
    paymentMethodId: add.data.paymentMethod.id, idempotencyKey: `qa-paid-${run}`,
  }

  let originalInvoiceId
  let originalPaymentId
  await check('Concurrent checkout returns committed billing state and records one charge', async () => {
    const responses = await Promise.all(Array.from({ length: 12 }, () => (
      req('/api/billing/checkout', restaurant, 'POST', payload)
    )))
    const saved = await state(restaurant)
    result.firstCheckout = {
      responses: responses.map(({ status, error, data }) => ({
        status, error, invoice: data?.invoice?.status, payment: data?.payment?.status,
        plan: data?.subscription?.plan_code,
      })),
      saved,
    }
    for (const response of responses) {
      assert.equal(response.status, 200, response.error)
      assert.equal(response.data.subscription.plan_code, 'platinum')
      assert.equal(response.data.invoice.status, 'PAID')
      assert.equal(response.data.payment.status, 'SUCCEEDED')
      assert.equal(Number(response.data.invoice.amount), 349)
      assert.equal(Number(response.data.payment.amount), 349)
      assert.equal(response.data.invoice.currency, 'USD')
    }
    originalInvoiceId = responses[0].data.invoice.id
    originalPaymentId = responses[0].data.payment.id
    assert.ok(responses.every(({ data }) => data.invoice.id === originalInvoiceId))
    assert.ok(responses.every(({ data }) => data.payment.id === originalPaymentId))
    assert.equal(saved.code, 'platinum')
    assert.deepEqual([saved.paid, saved.open, saved.succeeded, saved.charge_events], [1,0,1,1])
    return { ...result.firstCheckout, sameInvoiceAndPayment: true }
  })

  await check('Same checkout request replays without another invoice or charge', async () => {
    const response = await req('/api/billing/checkout', restaurant, 'POST', payload)
    const saved = await state(restaurant)
    result.checkoutReplay = { status: response.status, error: response.error, saved }
    assert.equal(response.status, 200, response.error)
    assert.equal(response.data.invoice.id, originalInvoiceId)
    assert.equal(response.data.payment.id, originalPaymentId)
    assert.deepEqual([saved.paid, saved.open, saved.succeeded, saved.charge_events], [1,0,1,1])
    return result.checkoutReplay
  })

  await check('Checkout rejects reuse of a key for a different billing cycle', async () => {
    const response = await req('/api/billing/checkout', restaurant, 'POST', { ...payload, billingCycle: 'YEARLY' })
    assert.equal(response.status, 400, response.error)
    const saved = await state(restaurant)
    assert.deepEqual([saved.paid, saved.open, saved.succeeded, saved.charge_events], [1,0,1,1])
    return { status: response.status, saved }
  })

  await check('Assistant with no provider refuses messages without creating a conversation or usage debit', async () => {
    const capabilities = await req('/api/assistant/capabilities', restaurant)
    const list = await req('/api/assistant/conversations', restaurant)
    const message = await req('/api/assistant/messages', restaurant, 'POST', { message: 'Summarize my inventory.' })
    assert.deepEqual([capabilities.status, list.status, message.status], [200,200,403])
    assert.equal(capabilities.data.enabled, false)
    assert.equal(capabilities.data.reason, 'env_disabled')
    assert.deepEqual(list.data.conversations, [])
    const { rows: [counts] } = await pool.query(
      `SELECT (SELECT count(*)::int FROM assistant_conversation WHERE tenant_id=$1) AS conversations,
        (SELECT count(*)::int FROM usage_meter WHERE tenant_id=$1 AND meter_type LIKE 'ai_%') AS meters`,
      [restaurant.id],
    )
    assert.deepEqual(counts, { conversations: 0, meters: 0 })
    return { capabilities: capabilities.status, list: list.status, message: message.status, counts }
  })

  if (exerciseAssistant) {
    await check('Assistant conversation belongs to the authenticated workspace', async () => {
      const other = await makeFixture('RESTAURANT', 'other-scale', 'platinum')
      const created = await req('/api/assistant/conversations', restaurant, 'POST', { title: 'Scoped QA conversation' })
      assert.equal(created.status, 201, created.error)
      const conversationId = created.data.conversation.id
      const owner = await req(`/api/assistant/conversations/${conversationId}/messages`, restaurant)
      const foreign = await req(`/api/assistant/conversations/${conversationId}/messages`, other)
      const foreignList = await req('/api/assistant/conversations', other)
      assert.deepEqual([owner.status, foreign.status, foreignList.status], [200,404,200])
      assert.deepEqual(foreignList.data.conversations, [])
      return { created: created.status, owner: owner.status, foreign: foreign.status, foreignCount: 0 }
    })
  }

  await check('Downgrade to Free Trial is nonbillable and retains the selected Growth target', async () => {
    const growth = await plan('RESTAURANT', 'silver')
    const freeCheckout = {
      planId: restaurantFree, billingCycle: 'MONTHLY', trialTargetPlanId: growth,
      idempotencyKey: `qa-free-${run}`,
    }
    const mismatched = await req('/api/billing/checkout', restaurant, 'POST', {
      ...freeCheckout, idempotencyKey: payload.idempotencyKey,
    })
    const before = await state(restaurant)
    const downgraded = await req('/api/billing/checkout', restaurant, 'POST', freeCheckout)
    const saved = await state(restaurant)
    const replay = await req('/api/billing/checkout', restaurant, 'POST', freeCheckout)
    const after = await state(restaurant)
    const mismatchedPaid = await req('/api/billing/checkout', restaurant, 'POST', {
      ...payload, idempotencyKey: freeCheckout.idempotencyKey,
    })
    const capabilities = await req('/api/assistant/capabilities', restaurant)
    result.freeCheckout = {
      mismatched: mismatched.status, tierBefore: before.code, first: downgraded.status,
      replay: replay.status, originalTrialEnd: saved.trial_end, replayTrialEnd: after.trial_end,
      mismatchedPaid: mismatchedPaid.status,
    }
    assert.equal(mismatched.status, 400)
    assert.equal(before.code, 'platinum')
    assert.equal(downgraded.status, 200, downgraded.error)
    assert.equal(replay.status, 200, replay.error)
    assert.deepEqual(replay.data, downgraded.data)
    assert.equal(replay.data.trialTargetPlan.code, 'silver')
    assert.equal(saved.trial_end.toISOString(), after.trial_end.toISOString())
    assert.equal(mismatchedPaid.status, 400)
    assert.equal(downgraded.data.trialTargetPlan.code, 'silver')
    assert.equal(saved.code, 'free')
    assert.equal(saved.trial_active, true)
    assert.equal(saved.succeeded, 1)
    assert.equal(capabilities.status, 403)
    return { status: downgraded.status, plan: saved.code, trialActive: saved.trial_active, selectedTarget: 'silver', assistant: capabilities.status }
  })

  await check('Replaying the paid checkout after downgrade preserves the current trial', async () => {
    const response = await req('/api/billing/checkout', restaurant, 'POST', payload)
    assert.equal(response.status, 200, response.error)
    assert.equal(response.data.invoice.id, originalInvoiceId)
    assert.equal(response.data.payment.id, originalPaymentId)
    assert.equal(response.data.subscription.plan_code, 'free')
    const saved = await state(restaurant)
    assert.equal(saved.code, 'free')
    assert.deepEqual([saved.paid, saved.open, saved.succeeded, saved.charge_events], [1,0,1,1])
    return { status: response.status, saved }
  })

  if (exerciseExpiry) {
    await check('Expired trial job preserves ordinary reads and blocks writes and reports', async () => {
      await pool.query(
        `UPDATE subscription SET free_sandbox_expires_at = now() - interval '1 minute'
         WHERE tenant_id = $1 AND tenant_type = $2`,
        [restaurant.id, restaurant.type],
      )
      const { runFreeSandboxExpiryJob } = await import(new URL('jobs/free-sandbox-expiry.job.js', apiSrc))
      const first = await runFreeSandboxExpiryJob()
      const replay = await runFreeSandboxExpiryJob()
      assert.ok(first.locked >= 1)
      assert.equal(replay.locked, 0)
      const read = await req('/api/products?limit=1', restaurant)
      const write = await req('/api/orders', restaurant, 'POST', { items: [] })
      const report = await req('/api/reports/restaurant/order-volume', restaurant)
      const recovery = await req('/api/billing/status', restaurant)
      const browserReport = await req('/api/reports/restaurant/order-volume', restaurant, 'GET', undefined, 'cookie')
      const accountLifecycle = await req('/api/account/deletion-status', restaurant, 'GET', undefined, 'cookie')
      assert.deepEqual([read.status, write.status, report.status, recovery.status], [200,402,402,200])
      assert.deepEqual([browserReport.status, accountLifecycle.status], [402,200])
      assert.ok(recovery.data.access.isLocked)
      assert.equal(recovery.data.access.lockReason, 'free_sandbox_expired')
      return { read: read.status, write: write.status, report: report.status, recovery: recovery.status,
        browserReport: browserReport.status, accountLifecycle: accountLifecycle.status,
        lockReason: recovery.data.access.lockReason, retryLocks: replay.locked }
    })
  }
} catch (error) {
  result.aborted = { message: error.message, code: error.code ?? null }
} finally {
  if (server) await new Promise((resolve) => server.close(resolve))
  await new Promise((resolve) => identity.close(resolve))
  if (pool) await pool.end()
  result.finishedAt = new Date().toISOString()
  let report = './live-after.json'
  if (process.argv.includes('--capture-free-before')) report = './live-free-before.json'
  if (exerciseAssistant) report = './live-assistant-no-provider.json'
  if (exerciseExpiry) report = './live-trial-expiry.json'
  const outArg = process.argv.find((arg) => arg.startsWith('--out='))
  if (outArg) report = `./${outArg.slice(6).replace(/[^\w.-]/g, '')}`
  await writeFile(new URL(report, import.meta.url), JSON.stringify(result, null, 2) + '\n')
  console.log(JSON.stringify({ cases: result.cases.length, failing: result.cases.filter((test) => test.status === 'FAIL').map((test) => test.name), aborted: result.aborted }))
  if (result.aborted || result.cases.some((test) => test.status === 'FAIL')) process.exitCode = 1
}
