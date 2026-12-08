/**
 * Isolated local QA API with a real signed-token/JWKS verification path.
 * Never point this fixture at an existing development or hosted database.
 * PostgreSQL must be the disposable QA cluster on loopback port 55463.
 */
import http from 'node:http'
import fs from 'node:fs'
import path from 'node:path'
import { createRequire } from 'node:module'

const root = path.resolve(import.meta.dirname, '../..')
const requireApi = createRequire(new URL('../../apps/api/package.json', import.meta.url))
const { generateKeyPair, exportJWK, SignJWT } = requireApi('jose')
const mode = process.argv[2] || 'serve'
if (!['serve', 'serve-reuse', 'serve-keycloak', 'migrate-rbac'].includes(mode)) {
  throw new Error('Use serve, serve-reuse, serve-keycloak, or migrate-rbac')
}
const realKeycloak = mode === 'serve-keycloak'
const reuse = mode === 'serve-reuse' || realKeycloak
const database = mode === 'migrate-rbac' ? 'rbac_audit' : 'web_e2e'
const url = `postgresql://postgres@127.0.0.1:55463/${database}`
const keycloak = realKeycloak
  ? JSON.parse(fs.readFileSync(path.join(root, 'tmp/qa-autonomous-keycloak/settings.local.json'), 'utf8'))
  : null
if (keycloak && (keycloak.issuerBase !== 'http://127.0.0.1:8185' || keycloak.realm !== 'qa-real-keycloak')) {
  throw new Error('Unexpected Keycloak fixture identity')
}
const apiPort = realKeycloak ? 3105 : reuse ? 3103 : 3101
const webPort = realKeycloak ? 5182 : reuse ? 5180 : 5179
const oidcPort = reuse ? 8183 : 8181
const apiBase = `http://127.0.0.1:${apiPort}`
const issuerBase = keycloak?.issuerBase ?? `http://127.0.0.1:${oidcPort}`
const realm = keycloak?.realm ?? 'qa-local'
const issuer = `${issuerBase}/realms/${realm}`
const seededFixturePath = path.join(root, 'tmp/qa-autonomous-backend/web-fixtures.local.json')
const target = reuse ? seededFixturePath.replace('.local.json', '-retest.local.json') : seededFixturePath
Object.assign(process.env, {
  NODE_ENV: 'test', APP_ENV: 'dev', RAILWAY_ENVIRONMENT: 'qa-isolated',
  SKIP_RAILWAY_ENV_FILE: '1', SUPPLIFY_DATABASE_URL: url, DATABASE_URL: url,
  DATABASE_MIGRATION_URL: url, DATABASE_SSL: 'false', DATABASE_POOL_MAX: '8',
  REDIS_URL: '', REDIS_PUBLIC_URL: '', CRONS_ENABLED: 'false',
  EMAIL_ENABLED: 'false', EMAIL_LOG_ONLY: 'true', WHATSAPP_ENABLED: 'false',
  AI_ENABLED: 'false', OPENAI_API_KEY: '', VAPID_PRIVATE_KEY: '', VAPID_PUBLIC_KEY: '',
  PAYMENTS_MODE: 'mock', BILLING_GATEWAY: 'stub', RATE_LIMIT_ENABLED: 'false',
  KEYCLOAK_BASE_URL: issuerBase, KEYCLOAK_PUBLIC_URL: issuerBase, KEYCLOAK_URL: issuerBase,
  KEYCLOAK_REALM: realm, KEYCLOAK_CLIENT_ID: 'supplify-web', KEYCLOAK_CLIENT_SECRET: keycloak?.clientSecret ?? '',
  KEYCLOAK_ADMIN: '', KEYCLOAK_ADMIN_PASSWORD: '',
  OAUTH_CALLBACK_BASE_URL: apiBase, AUTH_EMAIL_OTP_ENABLED: 'false',
  COOKIE_SECURE: 'false', COOKIE_DOMAIN: '', COOKIE_SAME_SITE: 'lax',
  SESSION_SECRET: 'isolated-qa-session-secret-20261203',
  JWT_SECRET: 'isolated-qa-jwt-secret-20261203',
  IMPERSONATION_SECRET: 'isolated-qa-impersonation-secret-20261203',
  STORAGE_ENDPOINT: 'http://127.0.0.1:59999', S3_ENDPOINT: 'http://127.0.0.1:59999',
  WEB_ORIGIN: `http://127.0.0.1:${webPort}`, WEB_ORIGINS: `http://localhost:${webPort},http://127.0.0.1:${webPort}`,
  PUBLIC_FRONTEND_URL: `http://127.0.0.1:${webPort}`, PUBLIC_API_URL: apiBase,
  // Mirror the committed Railway api.env so driver GPS sessions are exercised.
  GPS_TRACKING_ENABLED: 'true', GPS_TRACKING_SESSIONS_ENABLED: 'true',
  LOG_LEVEL: 'error',
})
// Opt-in local-disk storage so upload flows (proof of delivery, documents) can run end to end.
// Files stay under the ignored tmp/ folder; dev malware-scan bypass applies (APP_ENV=dev).
if (process.env.QA_FIXTURE_STORAGE === 'local') {
  Object.assign(process.env, {
    STORAGE_DRIVER: 'local',
    STORAGE_LOCAL_PATH: path.join(root, 'tmp/qa-autonomous-backend/uploads'),
    STORAGE_ENDPOINT: '',
    S3_ENDPOINT: '',
  })
}
const { config } = await import('../../apps/api/src/config/env.js')
if (config.DATABASE_URL !== url || config.DATABASE_MIGRATION_URL !== url || config.REDIS_URL) {
  throw new Error('Refusing fixture: database/cache configuration escaped isolation')
}
const { pool } = await import('../../apps/api/src/lib/db.js')
const { rows: identity } = await pool.query('SELECT current_database() AS name, inet_server_port() AS port')
if (identity[0].name !== database || identity[0].port !== 55463) throw new Error('Database identity mismatch')
const { runFullStartupMigrations } = await import('../../apps/api/src/lib/startup-migrations.js')
if (!reuse) await runFullStartupMigrations({ force: true })
if (mode === 'migrate-rbac') {
  console.log(JSON.stringify({ database, migrationsApplied: true, isolated: true }))
  await pool.end()
  process.exit(0)
}
const { assignOwnerRoleForUser } = await import('../../apps/api/src/lib/tenant-roles.js')
const { requiredRegistrationDocuments, LEGAL_PACK_VERSION } = await import('../../apps/api/src/lib/legal-documents.js')

const fixtures = reuse
  ? JSON.parse(fs.readFileSync(seededFixturePath, 'utf8'))
  : await seedFixtures()

if (!realKeycloak && !fixtures.foreignRestaurant) {
  fixtures.foreignRestaurant = await seedTenant('RESTAURANT', 'foreign-restaurant')
}

// Synthetic supplier team members provisioned as an accepted invitation would leave them:
// app_user role SUPPLIER plus the supplier tenant's system role. Linking, assignment, GPS and
// proof of delivery then go through the real API.
async function seedSupplierMember(alias, roleName) {
  return seedTenantMember('SUPPLIER', alias, roleName)
}
async function seedTenantMember(tenantType, alias, roleName) {
  const { ensureTenantSystemRoles, getRoleIdByName, assignTenantUserRole } =
    await import('../../apps/api/src/lib/tenant-roles.js')
  const supplierId = (tenantType === 'SUPPLIER' ? fixtures.supplier : fixtures.restaurant).tenantId
  const sub = `qa-autonomous-20261203-${alias}`
  const email = `qa-${alias}@qa.invalid`
  const { rows: [user] } = await pool.query(
    `INSERT INTO app_user(keycloak_sub,email,display_name,role) VALUES($1,$2,$3,$4)
     ON CONFLICT(keycloak_sub) DO UPDATE SET email=EXCLUDED.email RETURNING id`,
    [sub, email, `QA ${alias.toUpperCase()}`, tenantType]
  )
  await ensureTenantSystemRoles(supplierId, tenantType)
  const roleId = await getRoleIdByName(supplierId, tenantType, roleName)
  if (!roleId) throw new Error(`Missing ${tenantType} system role ${roleName}`)
  await assignTenantUserRole({ userId: user.id, roleId, tenantId: supplierId, tenantType })
  return { tenantId: supplierId, tenantType, userId: user.id, sub, email, roleName }
}
if (!realKeycloak) {
  fixtures.driver = await seedSupplierMember('driver', 'Driver')
  fixtures.secondDriver = await seedSupplierMember('driver-two', 'Driver')
  // One member per non-owner system role, for the runtime role x endpoint matrix.
  const { getSystemRoleDefinitions } = await import('../../apps/api/src/lib/tenant-roles.js')
  fixtures.members = {}
  for (const tenantType of ['SUPPLIER', 'RESTAURANT']) {
    for (const role of getSystemRoleDefinitions(tenantType)) {
      if (role.name === 'Owner') continue
      const alias = `${tenantType === 'SUPPLIER' ? 'sup' : 'res'}-${role.name.toLowerCase().replace(/[^a-z]+/g, '-')}`
      fixtures.members[alias] = await seedTenantMember(tenantType, alias, role.name)
    }
  }
}

async function seedTenant(type, alias, resetPlan = false) {
  const table = type.toLowerCase()
  const email = `qa-${alias}@qa.invalid`
  const slug = `qa-autonomous-20261203-${alias}`
  const { rows: orgs } = await pool.query(
    `INSERT INTO ${table}_organizations(name,slug) VALUES($1,$2)
     ON CONFLICT(slug) DO UPDATE SET name=EXCLUDED.name RETURNING id`,
    [`QA ${alias.toUpperCase()} organization`, slug]
  )
  const { rows: tenants } = await pool.query(
    `INSERT INTO ${table}(name,slug,organization_id,is_main_branch,contact_email,subscription_tier)
     VALUES($1,$2,$3,true,$4,'PLATINUM')
     ON CONFLICT(slug) DO UPDATE SET contact_email=EXCLUDED.contact_email RETURNING id`,
    [`QA ${alias.toUpperCase()}`, slug, orgs[0].id, email]
  )
  const { rows: users } = await pool.query(
    `INSERT INTO app_user(keycloak_sub,email,display_name,role) VALUES($1,$2,$3,$4)
     ON CONFLICT(keycloak_sub) DO UPDATE SET email=EXCLUDED.email RETURNING id`,
    [slug, email, `QA ${alias.toUpperCase()} owner`, type]
  )
  await assignOwnerRoleForUser(users[0].id, tenants[0].id, type)
  const { rows: plans } = await pool.query(
    `SELECT id,name FROM subscription_plan WHERE tenant_type=$1 AND code='platinum' AND is_active=true LIMIT 1`, [type]
  )
  if (!plans.length) throw new Error(`Missing Scale plan for ${type}`)
  if (resetPlan) {
    await pool.query('DELETE FROM subscription WHERE tenant_id=$1 AND tenant_type=$2', [tenants[0].id, type])
  }
  await pool.query(
    `INSERT INTO subscription(tenant_id,tenant_type,plan_id,plan_name,status,current_period_start,current_period_end)
     SELECT $1,$2,$3,$4,'ACTIVE',now(),now()+interval '30 days'
     WHERE NOT EXISTS (SELECT 1 FROM subscription WHERE tenant_id=$1 AND tenant_type=$2 AND status='ACTIVE')`,
    [tenants[0].id, type, plans[0].id, plans[0].name]
  )
  for (const document of requiredRegistrationDocuments(type)) {
    await pool.query(
      `INSERT INTO legal_acceptance(user_id,tenant_id,tenant_type,context,document_slug,document_version)
       SELECT $1,$2,$3,'registration',$4,$5 WHERE NOT EXISTS(
         SELECT 1 FROM legal_acceptance WHERE user_id=$1 AND document_slug=$4 AND document_version=$5)`,
      [users[0].id, tenants[0].id, type, document, LEGAL_PACK_VERSION]
    )
  }
  return { tenantId: tenants[0].id, orgId: orgs[0].id, userId: users[0].id, sub: slug, email }
}

async function seedFixtures() {
  const fixtures = {
    supplier: await seedTenant('SUPPLIER', 'supplier', true),
    restaurant: await seedTenant('RESTAURANT', 'restaurant', true),
  }
  const { rows: products } = await pool.query(
    `INSERT INTO product(supplier_id,sku,name,unit)
     VALUES($1,'QA-LOCAL-TOMATO','QA Fresh Tomatoes','kg')
     ON CONFLICT(supplier_id,sku) DO UPDATE SET name=EXCLUDED.name RETURNING id`, [fixtures.supplier.tenantId]
  )
  fixtures.productId = products[0].id
  await pool.query('DELETE FROM price WHERE product_id=$1', [fixtures.productId])
  await pool.query(`INSERT INTO price(product_id,currency,amount,min_qty,valid_from) VALUES($1,'USD',2.5,1,now()-interval '1 day')`, [fixtures.productId])
  await pool.query('UPDATE inventory SET available_qty=100 WHERE product_id=$1', [fixtures.productId])
  await pool.query(
    `INSERT INTO supplier_follow(restaurant_id,supplier_id,supplier_org_id) VALUES($1,$2,$3) ON CONFLICT DO NOTHING`,
    [fixtures.restaurant.tenantId, fixtures.supplier.tenantId, fixtures.supplier.orgId]
  )
  return fixtures
}

async function startSyntheticIssuer() {
  const { privateKey, publicKey } = await generateKeyPair('RS256')
  const jwk = { ...(await exportJWK(publicKey)), kid: 'qa-local-20261203', alg: 'RS256', use: 'sig' }
  for (const member of Object.values(fixtures.members ?? {})) {
    member.token = await new SignJWT({ email: member.email, email_verified: true, typ: 'Bearer', azp: 'supplify-web' })
      .setProtectedHeader({ alg: 'RS256', kid: jwk.kid }).setSubject(member.sub)
      .setIssuer(issuer).setAudience('supplify-web').setIssuedAt().setExpirationTime('6h').sign(privateKey)
  }
  for (const type of ['supplier', 'restaurant', 'foreignRestaurant', 'driver', 'secondDriver'].filter((t) => fixtures[t])) {
    fixtures[type].token = await new SignJWT({ email: fixtures[type].email, email_verified: true, typ: 'Bearer', azp: 'supplify-web' })
      .setProtectedHeader({ alg: 'RS256', kid: jwk.kid }).setSubject(fixtures[type].sub)
      .setIssuer(issuer).setAudience('supplify-web').setIssuedAt().setExpirationTime('6h').sign(privateKey)
  }
  const oidc = http.createServer((req, res) => {
    res.setHeader('content-type', 'application/json')
    if (req.url === '/realms/qa-local/.well-known/openid-configuration') {
      res.end(JSON.stringify({ issuer, jwks_uri: `${issuer}/protocol/openid-connect/certs`, userinfo_endpoint: `${issuer}/protocol/openid-connect/userinfo` }))
    } else if (req.url === '/realms/qa-local/protocol/openid-connect/certs') {
      res.end(JSON.stringify({ keys: [jwk] }))
    } else {
      res.statusCode = 404
      res.end(JSON.stringify({ error: 'Local fixture supports discovery and JWKS only' }))
    }
  })
  await new Promise(resolve => oidc.listen(oidcPort, '127.0.0.1', resolve))
  return oidc
}
const oidc = realKeycloak ? null : await startSyntheticIssuer()
const { createApp } = await import('../../apps/api/src/app.js')
const { markStartupMigrationsReady } = await import('../../apps/api/src/lib/startup-readiness.js')
markStartupMigrationsReady()
const api = http.createServer(createApp())
await new Promise(resolve => api.listen(apiPort, '127.0.0.1', resolve))
if (oidc) {
  fs.mkdirSync(path.dirname(target), { recursive: true })
  fs.writeFileSync(target, JSON.stringify({ ...fixtures, database, api: apiBase, issuer }, null, 2))
}
console.log(JSON.stringify({ database, api: apiBase, isolated: true, auth: realKeycloak ? 'local Keycloak OAuth' : 'synthetic JWT/JWKS' }))
async function close() {
  await new Promise(resolve => api.close(resolve))
  if (oidc) await new Promise(resolve => oidc.close(resolve))
  await pool.end()
  process.exit(0)
}
process.on('SIGINT', close)
process.on('SIGTERM', close)
