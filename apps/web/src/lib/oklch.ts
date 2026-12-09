export interface Oklch {
  l: number
  c: number
  h: number
}

const toLinear = (channel: number) =>
  channel <= 0.04045 ? channel / 12.92 : Math.pow((channel + 0.055) / 1.055, 2.4)

/** `#rgb` / `#rrggbb` → OKLCH (Björn Ottosson's OKLab, sRGB D65). Null for anything else. */
export function hexToOklch(hex: string | null | undefined): Oklch | null {
  if (!hex) return null
  const match = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(hex.trim())
  if (!match) return null
  const digits =
    match[1].length === 3
      ? match[1]
          .split('')
          .map((d) => d + d)
          .join('')
      : match[1]
  const [r, g, b] = [0, 2, 4].map((i) => toLinear(parseInt(digits.slice(i, i + 2), 16) / 255))

  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b)
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b)
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b)

  const L = 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s
  const A = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s
  const B = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s

  const C = Math.sqrt(A * A + B * B)
  let H = (Math.atan2(B, A) * 180) / Math.PI
  if (H < 0) H += 360
  return { l: round(L, 4), c: round(C, 4), h: round(C < 0.0001 ? 0 : H, 2) }
}

/**
 * Brand seed channels for index.css (`--brand-l/c/h`). The primary color wins; the
 * accent is the fallback. Null when neither is a valid hex color.
 */
export function brandSeedStyle(
  primary?: string | null,
  accent?: string | null
): Record<'--brand-l' | '--brand-c' | '--brand-h', string> | null {
  const seed = hexToOklch(primary) ?? hexToOklch(accent)
  if (!seed) return null
  return { '--brand-l': String(seed.l), '--brand-c': String(seed.c), '--brand-h': String(seed.h) }
}

function round(value: number, places: number) {
  const f = 10 ** places
  return Math.round(value * f) / f
}
