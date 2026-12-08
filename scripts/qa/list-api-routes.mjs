/**
 * Print every Express route the API registers, as JSON lines of { method, path }.
 *
 *   node scripts/qa/list-api-routes.mjs > tmp/api-routes.json
 *
 * Builds the app with createApp() under isolated settings (no listen, no Redis, no crons) and
 * walks the router stack, so mounted sub-routers and router-level paths are included.
 */
const url = 'postgresql://postgres@127.0.0.1:55463/web_e2e'
Object.assign(process.env, {
  NODE_ENV: 'test', APP_ENV: 'dev', RAILWAY_ENVIRONMENT: 'qa-isolated', SKIP_RAILWAY_ENV_FILE: '1',
  SUPPLIFY_DATABASE_URL: url, DATABASE_URL: url, DATABASE_MIGRATION_URL: url, DATABASE_SSL: 'false',
  REDIS_URL: '', REDIS_PUBLIC_URL: '', CRONS_ENABLED: 'false', EMAIL_ENABLED: 'false',
  WHATSAPP_ENABLED: 'false', AI_ENABLED: 'false', LOG_LEVEL: 'silent',
  SESSION_SECRET: 'route-listing', JWT_SECRET: 'route-listing', IMPERSONATION_SECRET: 'route-listing',
})
const { createApp } = await import('../../apps/api/src/app.js')
const app = createApp()

function prefixOf(layer) {
  if (layer.path !== undefined && typeof layer.path === 'string') return layer.path
  const src = layer.regexp?.source ?? ''
  if (layer.regexp?.fast_slash) return ''
  let p = src
    .replace(/^\^/, '')
    .replace(/\\\/\?\(\?=\\\/\|\$\)$/i, '')
    .replace(/\(\?:\\\/\(\[\^\\\/]\+\?\)\)/g, () => `/:${(layer.keys.shift() || { name: 'param' }).name}`)
    .replace(/\\\//g, '/')
  return p
}
const out = []
function walk(stack, base) {
  for (const layer of stack) {
    if (layer.route) {
      const paths = Array.isArray(layer.route.path) ? layer.route.path : [layer.route.path]
      for (const p of paths) {
        for (const method of Object.keys(layer.route.methods)) {
          if (method === '_all') continue
          out.push({ method: method.toUpperCase(), path: (base + p).replace(/\/+/g, '/').replace(/(.)\/$/, '$1') })
        }
      }
    } else if (layer.name === 'router' && layer.handle?.stack) {
      walk(layer.handle.stack, base + prefixOf({ ...layer, keys: [...(layer.keys || [])] }))
    }
  }
}
walk(app._router.stack, '')
const seen = new Set()
for (const r of out) {
  const k = `${r.method} ${r.path}`
  if (seen.has(k)) continue
  seen.add(k)
  console.log(JSON.stringify(r))
}
process.exit(0)
