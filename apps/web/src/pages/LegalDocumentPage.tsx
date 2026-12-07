import { useEffect, useState, type ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, FileText, Loader2, Printer } from 'lucide-react'
import { LegalMarkdown } from '../components/legal/LegalMarkdown'
import {
  LEGAL_DOCUMENTS,
  LEGAL_OPERATOR,
  LEGAL_PACK_VERSION,
  type LegalDocumentSlug,
  legalDocumentAssetUrl,
  legalDocumentTitleKey,
  legalDocumentDescriptionKey,
} from '../lib/legalDocuments'
import { SupplifyLogo } from '../components/SupplifyLogo'
import { PageHeader } from '../components/ui/page-header'
import { Button } from '../components/ui/button'
import { ErrorState } from '../components/ui/error-state'
import { ensureNamespace, getActiveLocale } from '../i18n'

const SLUGS = new Set(Object.keys(LEGAL_DOCUMENTS))

function isLegalSlug(value: string | undefined): value is LegalDocumentSlug {
  return Boolean(value && SLUGS.has(value))
}

export function LegalDocumentPage() {
  const { t, i18n } = useTranslation('legal')
  const { t: common } = useTranslation('common')
  const { slug } = useParams<{ slug: string }>()
  const [markdown, setMarkdown] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)
  const [loadAttempt, setLoadAttempt] = useState(0)

  const meta = isLegalSlug(slug) ? LEGAL_DOCUMENTS[slug] : null

  useEffect(() => {
    void ensureNamespace('legal')
  }, [])

  useEffect(() => {
    if (!meta) {
      setLoading(false)
      return
    }
    let cancelled = false
    setLoading(true)
    setError(null)
    setMarkdown(null)
    const locale = getActiveLocale()
    const assetUrl = legalDocumentAssetUrl(meta.fileName, locale)
    fetch(assetUrl)
      .then((res) => {
        if (!res.ok && locale === 'ar') {
          return fetch(legalDocumentAssetUrl(meta.fileName, 'en')).then((fallback) => {
            if (!fallback.ok) throw new Error('Document not found')
            return fallback.text()
          })
        }
        if (!res.ok) throw new Error('Document not found')
        return res.text()
      })
      .then((text) => {
        if (!cancelled) setMarkdown(text)
      })
      .catch(() => {
        if (!cancelled) setError(t('document.loadError'))
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })
    return () => {
      cancelled = true
    }
  }, [meta, t, i18n.language, loadAttempt])

  if (!meta) {
    return (
      <LegalShell>
        <div className="py-16">
          <PageHeader
            title={t('document.notFoundTitle')}
            description={t('document.notFoundDescription')}
            className="text-center sm:flex-col sm:items-center [&_p]:mx-auto"
          />
          <div className="mt-6 text-center">
            <Link
              to="/legal"
              className="text-sm font-medium text-[var(--brand-mid)] hover:underline"
            >
              {t('document.viewAll')}
            </Link>
          </div>
        </div>
      </LegalShell>
    )
  }

  return (
    <LegalShell>
      <PageHeader
        breadcrumb={
          <Link
            to="/legal"
            className="inline-flex items-center gap-1.5 hover:text-[var(--brand-mid)]"
          >
            <ArrowLeft className="h-4 w-4 rtl:rotate-180" aria-hidden />
            {t('document.legalCenter')}
          </Link>
        }
        title={t(legalDocumentTitleKey(meta.slug))}
        description={t(legalDocumentDescriptionKey(meta.slug))}
        actions={
          <Button
            type="button"
            variant="outline"
            onClick={() => window.print()}
            disabled={loading || !markdown}
          >
            <Printer className="h-4 w-4" aria-hidden />
            {t('document.print')}
          </Button>
        }
        className="mb-2 print:hidden"
      />
      <p className="mb-8 text-xs text-[var(--text-muted)] print:hidden">
        {t('document.effective', {
          date: LEGAL_OPERATOR.effectiveDate,
          version: LEGAL_PACK_VERSION,
        })}
      </p>

      <div className="rounded-2xl border border-[var(--app-border)] bg-[var(--surface)] print:rounded-none print:border-0">
        <div className="border-b border-[var(--app-border)] px-4 py-4 sm:px-6 print:hidden">
          <p className="text-xs leading-relaxed text-[var(--text-muted)]">
            {t('document.providedBy', { company: LEGAL_OPERATOR.companyLegalName })}{' '}
            <a
              href={`mailto:${LEGAL_OPERATOR.supportEmail}`}
              className="text-[var(--brand-mid)] hover:underline"
            >
              {LEGAL_OPERATOR.supportEmail}
            </a>
          </p>
        </div>
        <div aria-busy={loading} className="min-w-0 px-4 py-6 sm:px-10 sm:py-10 print:p-0">
          {loading && (
            <div className="flex justify-center py-20">
              <Loader2
                className="h-8 w-8 text-[var(--brand-mid)] motion-safe:animate-spin"
                aria-hidden
              />
            </div>
          )}
          {error && (
            <ErrorState
              title={error}
              action={
                <Button variant="outline" onClick={() => setLoadAttempt((n) => n + 1)}>
                  {common('actions.retry')}
                </Button>
              }
            />
          )}
          {markdown && !loading && <LegalMarkdown markdown={markdown} />}
        </div>
      </div>
    </LegalShell>
  )
}

export function LegalHubPage() {
  const { t } = useTranslation('legal')
  const categories = [
    { key: 'core', label: t('hub.categories.core') },
    { key: 'role', label: t('hub.categories.role') },
    { key: 'product', label: t('hub.categories.product') },
    { key: 'reference', label: t('hub.categories.reference') },
  ] as const

  useEffect(() => {
    void ensureNamespace('legal')
  }, [])

  return (
    <LegalShell>
      <PageHeader
        title={t('hub.title')}
        description={t('hub.description', {
          version: LEGAL_PACK_VERSION,
          date: LEGAL_OPERATOR.effectiveDate,
        })}
        className="mb-5 [&_h1]:text-3xl sm:[&_h1]:text-4xl"
      />

      <nav aria-label={t('hub.categoryNavigation')} className="mb-8 flex flex-wrap gap-2">
        {categories.map(({ key, label }) => (
          <a
            key={key}
            href={'#legal-' + key}
            className="consumer-pressable inline-flex min-h-10 items-center rounded-full border border-[var(--app-border)] bg-[var(--surface)] px-3.5 text-sm font-medium text-[var(--brand-mid)] hover:bg-[var(--brand-ultra)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--brand-mid)]"
          >
            {label}
          </a>
        ))}
      </nav>
      <div className="grid gap-8">
        {categories.map(({ key, label }) => {
          const docs = Object.values(LEGAL_DOCUMENTS).filter((d) => d.category === key)
          if (docs.length === 0) return null
          return (
            <section
              key={key}
              id={'legal-' + key}
              className="scroll-mt-20"
              aria-labelledby={'legal-heading-' + key}
            >
              <h2
                id={'legal-heading-' + key}
                className="mb-3 text-base font-semibold text-[var(--text)]"
              >
                {label}
              </h2>
              <ul className="grid gap-3 sm:grid-cols-2">
                {docs.map((doc) => (
                  <li key={doc.slug}>
                    <Link
                      to={`/legal/${doc.slug}`}
                      className="consumer-pressable group flex h-full min-w-0 items-start gap-3 rounded-xl border border-[var(--app-border)] bg-[var(--surface)] p-4 transition-colors hover:border-[var(--brand)]/40 hover:bg-[var(--brand-ultra)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-mid)]"
                    >
                      <FileText
                        className="mt-0.5 h-5 w-5 shrink-0 text-[var(--brand-mid)]"
                        aria-hidden
                      />
                      <span>
                        <span className="block text-sm font-semibold text-[var(--text)] group-hover:text-[var(--brand-mid)]">
                          {t(legalDocumentTitleKey(doc.slug))}
                        </span>
                        <span className="mt-0.5 block text-xs text-[var(--text-muted)]">
                          {t(legalDocumentDescriptionKey(doc.slug))}
                        </span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )
        })}
      </div>

      <footer className="mt-12 rounded-xl border border-[var(--app-border)] bg-[var(--brand-ultra)] px-6 py-5 text-center text-xs text-[var(--text-muted)]">
        {t('hub.footerInquiries')}{' '}
        <a
          href={`mailto:${LEGAL_OPERATOR.supportEmail}`}
          className="text-[var(--brand-mid)] hover:underline"
        >
          {LEGAL_OPERATOR.supportEmail}
        </a>
        {' · '}
        {t('hub.footerPrivacy')}{' '}
        <a
          href={`mailto:${LEGAL_OPERATOR.privacyEmail}`}
          className="text-[var(--brand-mid)] hover:underline"
        >
          {LEGAL_OPERATOR.privacyEmail}
        </a>
      </footer>
    </LegalShell>
  )
}

function LegalShell({ children }: { children: ReactNode }) {
  const { t } = useTranslation('legal')

  return (
    <div className="min-h-dvh bg-[#f7f4ed] print:bg-white">
      <header className="sticky top-0 z-10 border-b border-[var(--app-border)] bg-[var(--surface)] print:hidden">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-4 py-4 sm:px-6">
          <Link to="/login">
            <SupplifyLogo size={32} variant="lockup" theme="light" />
          </Link>
          <Link to="/login" className="text-sm font-medium text-[var(--brand-mid)] hover:underline">
            {t('document.signIn')}
          </Link>
        </div>
      </header>
      <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-12 print:max-w-none print:px-0">
        {children}
      </main>
    </div>
  )
}
