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
    <main className="mx-auto grid min-h-dvh w-full max-w-content place-items-center px-4 py-8">
      <section
        className="w-full max-w-lg rounded-lg border border-line bg-surface p-6 shadow-xs sm:p-8"
        aria-labelledby="route-error-title"
      >
        <div className="mb-5 flex items-center justify-between gap-3">
          <SupplifyLogo size={34} tagline={false} />
          <p className="rounded-full bg-surface-mid px-2 py-1 font-mono text-xs font-medium text-ink-muted">
            {code}
          </p>
        </div>
        <h1 id="route-error-title" className="text-2xl font-semibold text-ink">
          {title}
        </h1>
        <p className="mt-2 max-w-prose text-sm text-ink-muted">{description}</p>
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
