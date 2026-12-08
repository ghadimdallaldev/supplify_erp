import { describe, expect, it } from 'vitest'
import { z } from 'zod'
import { partialPatch } from './zod-partial.js'

describe('partialPatch', () => {
  const create = z
    .object({
      name: z.string().min(1),
      wageType: z.enum(['HOURLY', 'SALARY']).default('HOURLY'),
      notes: z.string().nullable().default(null).optional(),
      active: z.boolean().optional(),
    })
    .strict()

  it('leaves omitted fields out instead of filling defaults', () => {
    expect(partialPatch(create).parse({})).toEqual({})
    expect(partialPatch(create).parse({ name: 'A' })).toEqual({ name: 'A' })
  })

  it('still validates fields that are sent', () => {
    expect(partialPatch(create).parse({ wageType: 'SALARY' })).toEqual({ wageType: 'SALARY' })
    expect(partialPatch(create).safeParse({ wageType: 'DAILY' }).success).toBe(false)
    expect(partialPatch(create).safeParse({ name: '' }).success).toBe(false)
  })

  it('keeps strict unknown-key handling', () => {
    expect(partialPatch(create).safeParse({ extra: 1 }).success).toBe(false)
  })

  it('does not change the create schema defaults', () => {
    expect(create.parse({ name: 'A' })).toEqual({ name: 'A', wageType: 'HOURLY', notes: null })
  })
})
