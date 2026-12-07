import { Link, isRouteErrorResponse, useRouteError } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { SupplifyLogo } from '../components/SupplifyLogo'
import { Button } from '../components/ui/button'

function ErrorShell({
  code,
  title,
  description,
  children,
}: {
  code: string
  title: string
  description: string
  children: React.ReactNode
}) {
  return (
    <main className="grid min-h-dvh place-items-center bg-[#f7f4ed] px-4 py-8">
      <section
        className="w-full max-w-lg rounded-2xl border border-[var(--app-border)] bg-[var(--surface)] p-6 sm:p-9"
        aria-labelledby="route-error-title"
      >
        <div className="mb-5 flex items-center justify-between gap-3">
          <SupplifyLogo size={34} tagline={false} />
          <p className="rounded-full bg-[var(--brand-pale)] px-3 py-1 text-sm font-semibold tabular-nums text-[var(--brand-mid)]">
            {code}
          </p>
        </div>
        <h1
          id="route-error-title"
          className="text-2xl font-semibold tracking-tight text-[var(--text)] sm:text-3xl"
        >
          {title}
        </h1>
        <p className="mt-2 max-w-md text-sm leading-relaxed text-[var(--text-mid)]">
          {description}
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-2">{children}</div>
      </section>
    </main>
  )
}

export function NotFoundPage() {
  const { t } = useTranslation('common')

  return (
    <ErrorShell code="404" title={t('notFound.title')} description={t('notFound.description')}>
      <Button asChild>
        <Link to="/">{t('notFound.goHome')}</Link>
      </Button>
      <Button type="button" variant="outline" onClick={() => window.history.back()}>
        {t('notFound.goBack')}
      </Button>
    </ErrorShell>
  )
}

/**
 * Route-level errorElement. Distinguishes router 404 responses from render/loader
 * crashes (rendered as a 500) so unknown URLs and real failures get distinct pages.
 */
export function RouteErrorPage() {
  const error = useRouteError()
  const { t } = useTranslation('common')

  if (isRouteErrorResponse(error) && error.status === 404) {
    return <NotFoundPage />
  }

  if (import.meta.env.DEV) {
    console.error('Route error boundary caught:', error)
  }

  return (
    <ErrorShell
      code="500"
      title={t('serverError.title')}
      description={t('serverError.description')}
    >
      <Button type="button" onClick={() => window.location.reload()}>
        {t('actions.reload')}
      </Button>
      <Button variant="outline" asChild>
        <Link to="/">{t('notFound.goHome')}</Link>
      </Button>
    </ErrorShell>
  )
}
