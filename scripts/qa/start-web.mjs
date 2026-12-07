import fs from 'node:fs/promises'
import path from 'node:path'
import { createRequire } from 'node:module'
import { pathToFileURL } from 'node:url'

const repo = path.resolve(import.meta.dirname, '../..')
const root = path.join(repo, 'apps/web')
const emptyEnv = path.join(repo, 'tmp/qa-empty-env')
await fs.mkdir(emptyEnv, { recursive: true })
const webPort = Number(process.env.QA_WEB_PORT || 5179)
const webOrigin = `http://127.0.0.1:${webPort}`
const apiOrigin = process.env.QA_API_URL || webOrigin
if (![5179, 5180, 5182].includes(webPort) || ![webOrigin, 'http://127.0.0.1:3101', 'http://127.0.0.1:3103', 'http://127.0.0.1:3105'].includes(apiOrigin)) {
  throw new Error('The QA web server requires a designated loopback origin.')
}
// Never load the developer's hosted .env files during an isolated browser run.
Object.assign(process.env, {
  VITE_API_URL: apiOrigin,
  VITE_APP_ENV: 'dev',
  VITE_KEYCLOAK_URL: webPort === 5182 ? 'http://127.0.0.1:8185' : 'http://127.0.0.1:8181',
  VITE_PUBLIC_FRONTEND_URL: webOrigin,
  VITE_CLIENT_STATE_RESET_TOKEN: 'qa-isolated',
})
const require = createRequire(path.join(root, 'package.json'))
const { createServer } = await import(pathToFileURL(path.join(path.dirname(require.resolve('vite')), 'dist/node/index.js')).href)
const tailwind = require('tailwindcss/loadConfig')(path.join(root, 'tailwind.config.js'))
const server = await createServer({
  root,
  configFile: path.join(root, 'vite.config.ts'),
  envDir: emptyEnv,
  css: { postcss: { plugins: [require('tailwindcss')({ ...tailwind, content: [path.join(root, 'src/**/*.{ts,tsx,js,jsx}')] }), require('autoprefixer')] } },
  server: { host: '127.0.0.1', port: webPort, strictPort: true, open: false },
})
await server.listen()
server.printUrls()
for (const signal of ['SIGINT', 'SIGTERM']) process.once(signal, async () => { await server.close(); process.exit(0) })
