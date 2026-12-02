import type { CSSProperties, ReactNode } from 'react'
import { cn } from '../../lib/utils'

type PublicPageLayoutProps = {
  children?: ReactNode
  title?: string
  subtitle?: string
  logoUrl?: string | null
  logoInitial?: string
  icon?: ReactNode
  appearance?: 'standard' | 'reservation'
  headerActions?: ReactNode
  centered?: boolean
  narrow?: boolean
  wide?: boolean
  className?: string
  style?: CSSProperties
  'data-testid'?: string
}

export function PublicPageLayout({
  children,
  title,
  subtitle,
  logoUrl,
  logoInitial,
  icon,
  appearance = 'standard',
  headerActions,
  centered = false,
  narrow = false,
  wide = false,
  className,
  style,
  'data-testid': testId,
}: PublicPageLayoutProps) {
  const showHero = title || subtitle || logoUrl || logoInitial
  const widthClass = narrow ? 'max-w-xl' : wide ? 'max-w-6xl' : 'max-w-3xl'
  const reservation = appearance === 'reservation'

  return (
    <div
      className={cn('min-h-dvh bg-[var(--brand-ultra)]', reservation && 'bg-[#f7f4ed]', className)}
      style={style}
      data-testid={testId}
    >
      {showHero && (
        <header
          className={cn(
            'border-b border-[var(--app-border)] bg-[var(--surface)] pwa-safe-top',
            reservation && 'border-[#40324d] bg-[#2a2038] text-[#fbf2ed]'
          )}
        >
          <div
            className={cn(
              'mx-auto px-4 py-5 sm:px-6',
              widthClass,
              centered && 'text-center',
              reservation && 'py-8 sm:py-12'
            )}
          >
            <div
              className={cn(
                'flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between',
                centered && 'sm:flex-col sm:items-center'
              )}
            >
              <div
                className={cn(
                  'flex min-w-0 gap-4',
                  centered && 'flex-col items-center',
                  reservation && 'items-center'
                )}
              >
                {icon && (
                  <span
                    aria-hidden
                    className="grid size-11 shrink-0 place-items-center rounded-xl bg-[#d5beef] text-[#442d61] sm:size-12"
                  >
                    {icon}
                  </span>
                )}
                {(logoUrl || logoInitial) &&
                  (logoUrl ? (
                    <img
                      src={logoUrl}
                      alt=""
                      className="h-14 w-14 shrink-0 rounded-2xl object-cover sm:h-16 sm:w-16"
                    />
                  ) : (
                    <div
                      aria-hidden
                      className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[var(--brand-pale)] text-xl font-semibold text-[var(--brand-mid)] sm:h-16 sm:w-16 sm:text-2xl"
                    >
                      {logoInitial}
                    </div>
                  ))}
                <div className={cn('min-w-0', centered && 'flex flex-col items-center')}>
                  {title && (
                    <h1
                      className={cn(
                        'text-pretty text-xl font-semibold text-[var(--text)] sm:text-2xl',
                        reservation &&
                          'break-words text-2xl tracking-tight text-inherit sm:text-4xl'
                      )}
                      style={{ textWrap: 'balance' }}
                    >
                      {title}
                    </h1>
                  )}
                  {subtitle && (
                    <p
                      className={cn(
                        'mt-2 text-base leading-relaxed text-[var(--lead-text-color)]',
                        reservation && 'max-w-[52ch] text-sm text-[#e1d4e8] sm:text-base'
                      )}
                    >
                      {subtitle}
                    </p>
                  )}
                </div>
              </div>
              {headerActions && (
                <div className={cn('flex shrink-0 flex-wrap gap-2', centered && 'justify-center')}>
                  {headerActions}
                </div>
              )}
            </div>
          </div>
        </header>
      )}

      <main
        className={cn(
          'mx-auto px-4 py-6 pwa-safe-bottom sm:px-6 sm:py-8',
          widthClass,
          centered && 'flex flex-col items-center'
        )}
      >
        {children}
      </main>
    </div>
  )
}

type PublicPanelProps = {
  children: ReactNode
  title?: string
  description?: string
  className?: string
}

export function PublicPanel({ children, title, description, className }: PublicPanelProps) {
  return (
    <section
      className={cn(
        'min-w-0 rounded-xl border border-[var(--app-border)] bg-[var(--surface)] p-4 sm:p-5',
        className
      )}
    >
      {(title || description) && (
        <div className="mb-4">
          {title && <h2 className="text-base font-semibold text-[var(--text)]">{title}</h2>}
          {description && <p className="mt-1 text-sm text-[var(--text-muted)]">{description}</p>}
        </div>
      )}
      {children}
    </section>
  )
}

export default PublicPageLayout
