import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Link, useNavigate } from 'react-router-dom'
import { Button } from '../components/ui/button'
import { Card, CardContent } from '../components/ui/card'
import { Alert, AlertDescription } from '../components/ui/alert'
import { PageHeader } from '../components/ui/page-header'
import { FileText, Loader2 } from 'lucide-react'
import {
  LegalAcceptancePanel,
  isLegalAcceptanceComplete,
} from '../components/legal/LegalAcceptancePanel'
import {
  buildLegalAcceptancePayload,
  LEGAL_PACK_VERSION,
  type LegalDocumentSlug,
} from '../lib/legalDocuments'
import { useGetMeQuery, useSubmitLegalReacceptanceMutation } from '../services/api'
import { refetchAppSession } from '../lib/refetchAppSession'
import { useAppDispatch } from '../hooks/redux'
import { LegalFooterLinks } from '../components/legal/LegalFooterLinks'
import { getRegisterCompletePath } from '../lib/referralToken'
import { ensureNamespace } from '../i18n'

export function LegalReacceptPage() {
  const { t } = useTranslation('legal')
  const navigate = useNavigate()
  const dispatch = useAppDispatch()
  const {
    data: user,
    isLoading,
    error: meError,
  } = useGetMeQuery(undefined, {
    refetchOnMountOrArgChange: true,
  })
  const [submitLegal, { isLoading: submitting }] = useSubmitLegalReacceptanceMutation()

  const [acceptedLegal, setAcceptedLegal] = useState<Set<LegalDocumentSlug>>(new Set())
  const [electronicSigned, setElectronicSigned] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const legalStatus = user?.legalStatus
  const variant = legalStatus?.variant === 'registration' ? 'registration' : 'invite'
  const accountType = legalStatus?.accountType ?? null
  const legalComplete = isLegalAcceptanceComplete(
    variant,
    accountType,
    acceptedLegal,
    electronicSigned
  )

  useEffect(() => {
    void ensureNamespace('legal')
  }, [])

  useEffect(() => {
    if (isLoading || !user) return
    if (user.role === 'PENDING') {
      navigate(getRegisterCompletePath(), { replace: true })
      return
    }
    if (legalStatus && !legalStatus.needsReacceptance) {
      navigate(user.role === 'STAFF_PORTAL' ? '/staff/dashboard' : '/app', { replace: true })
    }
  }, [isLoading, user, legalStatus, navigate])

  const handleSubmit = async () => {
    setError(null)
    if (!legalComplete) {
      setError(t('reaccept.acceptRequired'))
      return
    }
    try {
      await submitLegal(buildLegalAcceptancePayload(acceptedLegal)).unwrap()
      await refetchAppSession(dispatch)
      navigate(user?.role === 'STAFF_PORTAL' ? '/staff/dashboard' : '/app', { replace: true })
    } catch (err: unknown) {
      const apiErr = err as { data?: { error?: { message?: string } } }
      setError(apiErr?.data?.error?.message || t('reaccept.saveError'))
    }
  }

  if (isLoading) {
    return (
      <div
        role="status"
        aria-busy="true"
        className="flex min-h-dvh items-center justify-center bg-[#f7f4ed]"
      >
        <Loader2 className="h-8 w-8 text-[var(--brand-mid)] motion-safe:animate-spin" aria-hidden />
      </div>
    )
  }

  if (meError || !user) {
    return (
      <main className="flex min-h-dvh items-center justify-center bg-[#f7f4ed] px-4">
        <Card className="w-full max-w-md rounded-2xl">
          <CardContent className="space-y-4 py-6">
            <PageHeader title={t('reaccept.title')} description={t('reaccept.signInRequired')} />
            <Button className="w-full" asChild>
              <Link to="/login?returnTo=%2Flegal%2Freaccept">{t('document.signIn')}</Link>
            </Button>
          </CardContent>
        </Card>
      </main>
    )
  }

  return (
    <div className="flex min-h-dvh flex-col bg-[#f7f4ed]">
      <main className="flex flex-1 items-center justify-center px-4 py-6 sm:py-10">
        <Card className="w-full max-w-2xl rounded-2xl">
          <CardContent className="space-y-6 pt-6">
            <PageHeader
              breadcrumb={
                <span className="grid size-10 place-items-center rounded-xl bg-[var(--brand-pale)] text-[var(--brand-mid)]">
                  <FileText size={20} aria-hidden />
                </span>
              }
              title={t('reaccept.title')}
              description={t('reaccept.description', {
                version: LEGAL_PACK_VERSION,
                previous: legalStatus?.acceptedPackVersion
                  ? t('reaccept.previousAccepted', { version: legalStatus.acceptedPackVersion })
                  : '',
              })}
            />
            {error ? (
              <Alert variant="destructive">
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            ) : null}

            <LegalAcceptancePanel
              variant={variant}
              accountType={accountType}
              value={acceptedLegal}
              onChange={setAcceptedLegal}
              electronicSigned={electronicSigned}
              onElectronicSignedChange={setElectronicSigned}
              disabled={submitting}
            />

            <Button
              type="button"
              className="min-h-11 w-full"
              disabled={submitting || !legalComplete}
              onClick={handleSubmit}
            >
              {submitting ? (
                <>
                  <Loader2 className="h-4 w-4 motion-safe:animate-spin" aria-hidden />
                  {t('reaccept.saving')}
                </>
              ) : (
                t('reaccept.acceptContinue')
              )}
            </Button>
          </CardContent>
        </Card>
      </main>
      <footer className="px-4 pb-6 text-center text-xs text-[var(--text-muted)] sm:pb-8">
        <LegalFooterLinks />
      </footer>
    </div>
  )
}
