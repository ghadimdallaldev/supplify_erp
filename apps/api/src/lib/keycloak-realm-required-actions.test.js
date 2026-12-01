import { readFileSync } from 'node:fs'
import { expect, it } from 'vitest'

it.each(['realm-export.json', 'realm-export.preprod.json', 'realm-export.prod.json'])(
  '%s allows a password reset without requiring a password change at routine sign-in',
  (file) => {
    const { requiredActions } = JSON.parse(
      readFileSync(new URL(`../../../../deploy/keycloak/${file}`, import.meta.url), 'utf8')
    )
    expect(requiredActions.filter((action) => action.providerId === 'UPDATE_PASSWORD')).toEqual([
      expect.objectContaining({
        alias: 'UPDATE_PASSWORD',
        enabled: true,
        defaultAction: false,
      }),
    ])
  }
)
