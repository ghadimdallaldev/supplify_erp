import { describe, expect, it } from 'vitest'
import { brandSeedStyle, hexToOklch } from './oklch'

describe('hexToOklch', () => {
  it('converts reference colors', () => {
    expect(hexToOklch('#ffffff')).toEqual({ l: 1, c: 0, h: 0 })
    expect(hexToOklch('#000')).toEqual({ l: 0, c: 0, h: 0 })
    const red = hexToOklch('#ff0000')!
    expect(red.l).toBeCloseTo(0.628, 2)
    expect(red.c).toBeCloseTo(0.2577, 2)
    expect(red.h).toBeCloseTo(29.23, 0)
  })

  it('rejects anything that is not #rgb or #rrggbb', () => {
    expect(hexToOklch('rgb(0,0,0)')).toBeNull()
    expect(hexToOklch('#12345')).toBeNull()
    expect(hexToOklch('')).toBeNull()
    expect(hexToOklch(null)).toBeNull()
  })
})

describe('brandSeedStyle', () => {
  it('prefers the primary color and falls back to the accent', () => {
    const fromPrimary = brandSeedStyle('#5b21b6', '#ff0000')!
    expect(Number(fromPrimary['--brand-h'])).toBeGreaterThan(280)
    const fromAccent = brandSeedStyle(null, '#ff0000')!
    expect(Number(fromAccent['--brand-h'])).toBeCloseTo(29.23, 0)
    expect(brandSeedStyle('nope', undefined)).toBeNull()
  })
})
