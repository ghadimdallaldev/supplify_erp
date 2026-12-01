import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { readFileSync } from 'node:fs'
import test from 'node:test'

const root = new URL('../../', import.meta.url)

function readJson(file) {
  return JSON.parse(readFileSync(new URL(file, root), 'utf8'))
}

test('hosted Keycloak build configurations import credential-free realms', () => {
  for (const env of ['development', 'staging', 'preprod', 'production']) {
    const config = readJson(`deploy/railway/${env}/keycloak/railway.json`)
    const realm = readJson(config.build.buildArgs.REALM_EXPORT_FILE)
    assert.deepEqual(realm.users ?? [], [], `${env} realm must not provision seed accounts`)
    assert.ok(realm.clients.some((client) => client.clientId === 'supplify-mobile'))
  }
})

test('production promotion requires an explicit tested preprod SHA', () => {
  const result = spawnSync(process.execPath, ['scripts/promote-release.mjs', '--tier', 'prod'], {
    cwd: root,
    encoding: 'utf8',
  })
  assert.equal(result.status, 1)
  assert.match(result.stderr, /--uat-commit/)
})

test('Railway gates API promotion on database and migration readiness', () => {
  assert.equal(readJson('apps/api/railway.json').deploy.healthcheckPath, '/ready')
})

test('identity and scanner runtime pins include the selected security releases', () => {
  const keycloak = readFileSync(new URL('deploy/railway/keycloak/Dockerfile', root), 'utf8')
  const compose = readFileSync(new URL('docker-compose.yml', root), 'utf8')
  assert.match(keycloak, /^FROM quay\.io\/keycloak\/keycloak:26\.8\.2-3$/m)
  assert.match(keycloak, /--http-management-health-enabled=false/)
  assert.match(compose, /image: clamav\/clamav:1\.4\.7_base/)
})
