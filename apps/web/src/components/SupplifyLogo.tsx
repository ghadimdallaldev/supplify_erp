const LOGO_SRC = '/brand/supplify-logo.png'

interface SupplifyLogoProps {
  size?: number
  variant?: 'mark' | 'lockup'
  theme?: 'light' | 'dark'
  tagline?: boolean
}

export function SupplifyLogo({
  size = 40,
  variant = 'lockup',
  theme = 'light',
  tagline = true,
}: SupplifyLogoProps) {
  const wordmarkColor = theme === 'dark' ? 'var(--on-brand)' : 'var(--text)'
  const taglineColor =
    theme === 'dark' ? 'color-mix(in oklab, var(--on-brand) 80%, transparent)' : 'var(--text-muted)'

  const mark = (
    <img
      src={LOGO_SRC}
      alt="Supplify"
      width={size}
      height={size}
      style={{ width: size, height: size, objectFit: 'contain', flexShrink: 0 }}
      // React 18 warns on the camelCase fetchPriority prop; spread the lowercase attribute.
      {...{ fetchpriority: 'high' }}
    />
  )

  if (variant === 'mark') return mark

  const wordmarkSize = Math.round(size * 0.5)
  const taglineSize = Math.max(9, Math.round(size * 0.25))

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: Math.round(size * 0.28) }}>
      {mark}
      <div>
        <div
          style={{
            fontSize: wordmarkSize,
            fontWeight: 640,
            color: wordmarkColor,
            letterSpacing: 'calc(-0.02em * var(--tracking-scale, 1))',
            lineHeight: 1.1,
            fontFamily: 'var(--font-sans)',
          }}
        >
          Supplify
        </div>
        {tagline && (
          <div
            style={{
              fontSize: taglineSize,
              fontWeight: 500,
              color: taglineColor,
              fontFamily: 'var(--font-sans)',
            }}
          >
            Enterprise ERP
          </div>
        )}
      </div>
    </div>
  )
}
