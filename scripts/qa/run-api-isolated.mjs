/**
 * Run the API Vitest suite against the disposable QA PostgreSQL fixture only.
 *
 *   node scripts/qa/run-api-isolated.mjs <evidence-basename> [vitest file filters...]
 *
 * Pins every database URL to 127.0.0.1:55463/rbac_audit (verified before running),
 * disables Redis, Railway env-file loading, crons, email, WhatsApp and AI, and leaves
 * PAYMENTS_MODE unset so config-default assertions see their intended defaults.
 * Writes <basename>.json (Vitest JSON) and <basename>.log under the evidence folder.
 */
import { spawn } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'
import { createRequire } from 'node:module'

const root = path.resolve(import.meta.dirname, '../..')
const apiDir = path.join(root, 'apps/api')
const evidenceDir = path.join(root, 'docs/qa/autonomous-2026-12-03/evidence/backend')
const [name, ...filters] = process.argv.slice(2)
if (!name || !/^[\w.-]+$/.test(name)) throw new Error('Pass an evidence basename, e.g. api-2026-12-07b')

const database = process.env.QA_API_DATABASE || 'rbac_audit'
if (!['rbac_audit', 'marketplace_audit'].includes(database)) throw new Error('Unexpected QA database')
const url = `postgresql://postgres@127.0.0.1:55463/${database}`

const requireApi = createRequire(path.join(apiDir, 'package.json'))
const pg = requireApi('pg')
const client = new pg.Client({ connectionString: url })
await client.connect()
const { rows } = await client.query('SELECT current_database() AS db, inet_server_port() AS port, version() AS v')
await client.end()
if (rows[0].db !== database || rows[0].port !== 55463) throw new Error('Database identity mismatch')

const tmp = path.join(root, 'tmp/qa-api-temp')
fs.mkdirSync(tmp, { recursive: true })
const env = { ...process.env }
for (const k of Object.keys(env)) {
  if (/^(RAILWAY_|REDIS_|PAYMENTS_MODE$|DATABASE_|SUPPLIFY_DATABASE_URL$|OPENAI_|ANTHROPIC_)/.test(k)) delete env[k]
}
Object.assign(env, {
  NODE_ENV: 'test',
  SUPPLIFY_DATABASE_URL: url,
  DATABASE_URL: url,
  DATABASE_MIGRATION_URL: url,
  DATABASE_PRIVATE_URL: url,
  DATABASE_SSL: 'false',
  REDIS_URL: '',
  REDIS_PUBLIC_URL: '',
  SKIP_RAILWAY_ENV_FILE: '1',
  LOAD_RAILWAY_ENV_FILE: '0',
  CRONS_ENABLED: 'false',
  EMAIL_ENABLED: 'false',
  EMAIL_LOG_ONLY: 'true',
  WHATSAPP_ENABLED: 'false',
  AI_ENABLED: 'false',
  TZ: 'UTC',
  TEMP: tmp,
  TMP: tmp,
})

const jsonOut = path.join(evidenceDir, `${name}.json`)
const logOut = path.join(evidenceDir, `${name}.log`)
const args = [
  path.join(apiDir, 'node_modules/vitest/vitest.mjs'),
  'run',
  '--reporter=default',
  '--reporter=json',
  `--outputFile.json=${jsonOut}`,
  ...filters,
]
const log = fs.createWriteStream(logOut)
log.write(`# database=${rows[0].db} port=${rows[0].port} ${rows[0].v.split(',')[0]}\n# filters=${filters.join(' ') || '(full suite)'}\n`)
const child = spawn(process.execPath, args, { cwd: apiDir, env, stdio: ['ignore', 'pipe', 'pipe'] })
child.stdout.on('data', (d) => { process.stdout.write(d); log.write(d) })
child.stderr.on('data', (d) => { process.stderr.write(d); log.write(d) })
child.on('close', (code) => {
  log.end()
  try {
    const j = JSON.parse(fs.readFileSync(jsonOut, 'utf8'))
    console.log(JSON.stringify({ total: j.numTotalTests, passed: j.numPassedTests, failed: j.numFailedTests, pending: j.numPendingTests, files: j.numTotalTestSuites }))
  } catch {}
  process.exit(code ?? 1)
})
