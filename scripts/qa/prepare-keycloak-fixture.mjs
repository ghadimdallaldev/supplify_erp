import fs from 'node:fs/promises'
import { randomBytes } from 'node:crypto'

const directory = new URL('../../tmp/qa-autonomous-keycloak/', import.meta.url)
const seed = JSON.parse(await fs.readFile(new URL('../../tmp/qa-autonomous-backend/web-fixtures.local.json', import.meta.url), 'utf8'))
const app = seed.restaurant
const clientSecret = randomBytes(24).toString('hex')
const password = randomBytes(24).toString('hex') + '!Aa9'
const realm = {
  realm: 'qa-real-keycloak',
  enabled: true,
  sslRequired: 'none',
  loginWithEmailAllowed: true,
  accessTokenLifespan: 120,
  roles: { realm: [{ name: 'RESTAURANT' }] },
  clients: [
    {
      clientId: 'supplify-web',
      enabled: true,
      secret: clientSecret,
      publicClient: false,
      standardFlowEnabled: true,
      directAccessGrantsEnabled: false,
      redirectUris: ['http://127.0.0.1:3105/auth/callback'],
      webOrigins: ['http://127.0.0.1:5182'],
      attributes: { 'post.logout.redirect.uris': 'http://127.0.0.1:5182/login' },
    },
  ],
  users: [
    {
      id: app.sub,
      username: app.email,
      email: app.email,
      emailVerified: true,
      enabled: true,
      firstName: 'QA Restaurant',
      lastName: 'Owner',
      realmRoles: ['RESTAURANT'],
      credentials: [{ type: 'password', value: password, temporary: false }],
    },
  ],
}
await fs.mkdir(new URL('import/', directory), { recursive: true })
await fs.writeFile(new URL('import/qa-realm.json', directory), JSON.stringify(realm), { flag: 'wx' })
await fs.writeFile(new URL('settings.local.json', directory), JSON.stringify({
  issuerBase: 'http://127.0.0.1:8185', clientSecret, realm: realm.realm, username: app.email, password,
}), { flag: 'wx' })
console.log('Wrote disposable Keycloak realm and account under ignored tmp storage.')
