import assert from 'node:assert/strict'
import { test } from 'node:test'
import { sharedAppConfig } from './parity-config.mjs'

const fixture = () => ({ expo: { name: 'Supplify', slug: 'android', ios: { bundleIdentifier: 'com.supplify.mobile' }, android: { package: 'com.supplify.mobile', permissions: ['ACCESS_FINE_LOCATION'] }, extra: { apiUrl: 'http://localhost:4000', eas: { projectId: 'android-project' } } } })

test('allows separate EAS identities without mutating source configurations', () => {
  const android = fixture(), ios = fixture()
  ios.expo.slug = 'ios'
  ios.expo.extra.eas.projectId = 'ios-project'
  assert.deepStrictEqual(sharedAppConfig(android), sharedAppConfig(ios))
  assert.equal(android.expo.slug, 'android')
  assert.equal(ios.expo.extra.eas.projectId, 'ios-project')
})

test('still rejects native identifiers, permissions, API URLs and other EAS drift', () => {
  for (const change of [
    (app) => { app.expo.ios.bundleIdentifier = 'other' },
    (app) => { app.expo.android.package = 'other' },
    (app) => { app.expo.android.permissions = [] },
    (app) => { app.expo.extra.apiUrl = 'https://other.invalid' },
    (app) => { app.expo.extra.eas.otherSetting = true },
  ]) {
    const ios = fixture()
    change(ios)
    assert.notDeepStrictEqual(sharedAppConfig(fixture()), sharedAppConfig(ios))
  }
})
