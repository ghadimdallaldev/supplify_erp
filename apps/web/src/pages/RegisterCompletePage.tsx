import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { Button } from '../components/ui/button'
import { EntryLayout } from '../components/auth/EntryLayout'
import { Input } from '../components/ui/input'
import { Label } from '../components/ui/label'
import { Alert, AlertDescription } from '../components/ui/alert'
import {
  api,
  useCompleteRegistrationMutation,
  useGetMeQuery,
  useGetRegisterStatusQuery,
} from '../services/api'
import { refetchAppSession, hasStaleRegistrationState } from '../lib/refetchAppSession'
import { useAppDispatch } from '../hooks/redux'
import { Building2, Loader2, Store, Truck, UserRound } from 'lucide-react'
import type { FetchBaseQueryError } from '@reduxjs/toolkit/query'
import {
  LegalAcceptancePanel,
  isLegalAcceptanceComplete,
} from '../components/legal/LegalAcceptancePanel'
import { buildLegalAcceptancePayload, type LegalDocumentSlug } from '../lib/legalDocuments'
import { clearReferralToken } from '../lib/referralToken'
import { redirectToLogout } from '../lib/authRedirect'
import { ensureNamespace } from '../i18n'

type AccountType = 'RESTAURANT' | 'SUPPLIER' | 'CONSUMER'

function isUnauthorized(error: unknown): boolean {
  return (
    typeof error === 'object' &&
    error !== null &&
    'status' in error &&
    (error as FetchBaseQueryError).status === 401
  )
}

export function RegisterCompletePage() {
  const { t } = useTranslation('onboarding')
  const { t: entryT } = useTranslation('auth')
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const referralToken = searchParams.get('ref') || undefined
  const dispatch = useAppDispatch()
  const {
    data: user,
    isLoading: userLoading,
    error: userError,
    refetch: refetchUser,
  } = useGetMeQuery(undefined, {
    refetchOnMountOrArgChange: false,
    refetchOnFocus: false,
  })
  const {
    data: status,
    isLoading: statusLoading,
    isError: statusIsError,
    error: statusError,
    refetch: refetchStatus,
  } = useGetRegisterStatusQuery(undefined, {
    skip: !user,
    refetchOnMountOrArgChange: false,
    refetchOnFocus: false,
  })
  const [completeRegistration, { isLoading: submitting }] = useCompleteRegistrationMutation()

  const [accountType, setAccountType] = useState<AccountType | null>(null)
  const [businessName, setBusinessName] = useState('')
  const [phone, setPhone] = useState('')
  const [acceptedLegal, setAcceptedLegal] = useState<Set<LegalDocumentSlug>>(new Set())
  const [electronicSigned, setElectronicSigned] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [submitMessage, setSubmitMessage] = useState('')

  const legalComplete = isLegalAcceptanceComplete(
    'registration',
    accountType,
    acceptedLegal,
    electronicSigned
  )

  useEffect(() => {
    void ensureNamespace('onboarding')
    void ensureNamespace('auth')
  }, [])

  useEffect(() => {
    if (!user || user.role === 'ADMIN') return
    if (hasStaleRegistrationState({ role: user.role, needsSetup: status?.needsSetup })) {
      void refetchAppSession(dispatch)
      return
    }
    if (user.role === 'RESTAURANT' || user.role === 'SUPPLIER') {
      if (status?.needsSetup === false) {
        // Invited staff already joined a workspace — do not force owner activation UX.
        // Layout still redirects true pending-activation owners to /app/activate.
        navigate('/app', { replace: true })
      }
    }
  }, [user, status, navigate, dispatch])

  useEffect(() => {
    if (isUnauthorized(userError) || isUnauthorized(statusError)) {
      navigate('/login', { replace: true })
    }
  }, [userError, statusError, navigate])

  useEffect(() => {
    if (!submitting) {
      setSubmitMessage(t('registerComplete.creatingWorkspace'))
      return
    }
    setSubmitMessage(t('registerComplete.creatingWorkspace'))
    const timer = window.setTimeout(() => setSubmitMessage(t('registerComplete.almostDone')), 3000)
    return () => window.clearTimeout(timer)
  }, [submitting, t])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    if (!accountType) {
      setError(t('registerComplete.errors.chooseAccountType'))
      return
    }
    if (!legalComplete) {
      setError(t('registerComplete.errors.legalRequired'))
      return
    }
    try {
      await completeRegistration(
        accountType === 'CONSUMER'
          ? {
              accountType,
              name: user.name || user.email.split('@')[0],
              phone: phone.trim() || undefined,
              legalAcceptance: buildLegalAcceptancePayload(acceptedLegal),
            }
          : {
              accountType,
              businessName: businessName.trim(),
              phone: phone.trim() || undefined,
              referralToken,
              legalAcceptance: buildLegalAcceptancePayload(acceptedLegal),
            }
      ).unwrap()
      clearReferralToken()
      void refetchAppSession(dispatch)
      navigate(accountType === 'CONSUMER' ? '/shop' : '/app/activate', { replace: true })
    } catch (err: unknown) {
      const fetchErr = err as FetchBaseQueryError
      const isNetworkError =
        fetchErr?.status === 'FETCH_ERROR' ||
        fetchErr?.status === 'PARSING_ERROR' ||
        fetchErr?.status === 'TIMEOUT_ERROR'

      if (isNetworkError) {
        try {
          await refetchAppSession(dispatch)
          const me = await dispatch(
            api.endpoints.getMe.initiate(undefined, { forceRefetch: true })
          ).unwrap()
          const regStatus = await dispatch(
            api.endpoints.getRegisterStatus.initiate(undefined, { forceRefetch: true })
          ).unwrap()
          if (
            me.role !== 'PENDING' &&
            (me.role === 'RESTAURANT' || me.role === 'SUPPLIER') &&
            regStatus?.needsSetup === false
          ) {
            navigate('/app/activate', { replace: true })
            return
          }
        } catch {
          // fall through to user-facing error
        }
        setError(t('registerComplete.errors.serverRestart'))
        return
      }

      const errName = (err as { data?: { error?: { name?: string; message?: string } } })?.data
        ?.error?.name
      if (errName === 'EMAIL_NOT_VERIFIED') {
        setError(t('registerComplete.errors.emailNotVerified'))
        return
      }

      const message =
        (err as { data?: { error?: { message?: string } } })?.data?.error?.message ||
        t('registerComplete.errors.generic')
      setError(message)
    }
  }

  const loadError =
    statusIsError && !isUnauthorized(statusError) ? t('registerComplete.errors.statusVerify') : null

  if (userError && !user && !isUnauthorized(userError)) {
    return (
      <EntryLayout>
        <h1 className="entry-title">{t('registerComplete.title')}</h1>
        <Alert variant="destructive" className="entry-alert">
          <AlertDescription>{t('registerComplete.errors.statusVerify')}</AlertDescription>
        </Alert>
        <Button className="mt-4" onClick={() => void refetchUser()}>
          {entryT('entry.retrySetup')}
        </Button>
      </EntryLayout>
    )
  }

  if (userLoading || !user || (statusLoading && !status)) {
    return (
      <EntryLayout>
        <p role="status">{entryT('entry.loadingSetup')}</p>
      </EntryLayout>
    )
  }

  if (user.emailVerified === false) {
    return (
      <EntryLayout>
        <h1 className="entry-title">{t('registerComplete.verifyEmailTitle')}</h1>
        <p className="entry-description">
          {t('registerComplete.verifyEmailDescription', { email: user.email })}
        </p>
        <Button type="button" className="mt-6 w-full" onClick={() => redirectToLogout()}>
          {t('registerComplete.verifyEmailCta')}
        </Button>
      </EntryLayout>
    )
  }

  return (
    <EntryLayout>
      <h1 className="entry-title">{t('registerComplete.title')}</h1>
      <p className="entry-description">{t('registerComplete.description')}</p>
      <form onSubmit={handleSubmit} className="mt-7 space-y-6">
        {(error || loadError) && (
          <Alert variant="destructive">
            <AlertDescription>{error || loadError}</AlertDescription>
          </Alert>
        )}
        {loadError && (
          <Button variant="outline" type="button" onClick={() => void refetchStatus()}>
            {entryT('entry.retrySetup')}
          </Button>
        )}

        <fieldset className="min-w-0 space-y-2">
          <legend className="font-medium">{t('registerComplete.accountTypeLabel')}</legend>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <button
              type="button"
              aria-pressed={accountType === 'RESTAURANT'}
              onClick={() => setAccountType('RESTAURANT')}
              className={`flex flex-col items-center gap-2 rounded-lg border-2 p-4 transition-colors ${
                accountType === 'RESTAURANT'
                  ? 'border-[var(--brand)] bg-[var(--brand-pale)]'
                  : 'border-[var(--app-border)] hover:border-[var(--brand)]/40'
              }`}
            >
              <Store className="h-6 w-6" />
              <span className="text-sm font-medium">{t('registerComplete.restaurant')}</span>
            </button>
            <button
              type="button"
              aria-pressed={accountType === 'SUPPLIER'}
              onClick={() => setAccountType('SUPPLIER')}
              className={`flex flex-col items-center gap-2 rounded-lg border-2 p-4 transition-colors ${
                accountType === 'SUPPLIER'
                  ? 'border-[var(--brand)] bg-[var(--brand-pale)]'
                  : 'border-[var(--app-border)] hover:border-[var(--brand)]/40'
              }`}
            >
              <Truck className="h-6 w-6" />
              <span className="text-sm font-medium">{t('registerComplete.supplier')}</span>
            </button>
            <button
              type="button"
              aria-pressed={accountType === 'CONSUMER'}
              onClick={() => setAccountType('CONSUMER')}
              className={
                accountType === 'CONSUMER'
                  ? 'flex flex-col items-center gap-2 rounded-lg border-2 border-[var(--brand)] bg-[var(--brand-pale)] p-4'
                  : 'flex flex-col items-center gap-2 rounded-lg border-2 border-[var(--app-border)] p-4'
              }
            >
              <UserRound className="h-6 w-6" />
              <span className="text-sm font-medium">{entryT('entry.shopper')}</span>
            </button>
          </div>
        </fieldset>

        {accountType && (
          <>
            <h2 className="text-lg font-semibold">{entryT('entry.setupStep')}</h2>
            {accountType !== 'CONSUMER' && (
              <div className="space-y-2">
                <Label htmlFor="businessName">{t('registerComplete.businessNameLabel')}</Label>
                <div className="relative">
                  <Building2
                    className="absolute start-3 top-3 h-4 w-4 text-[var(--text-muted)]"
                    aria-hidden
                  />
                  <Input
                    id="businessName"
                    className="ps-9"
                    autoComplete="organization"
                    value={businessName}
                    onChange={(e) => setBusinessName(e.target.value)}
                    placeholder={t('registerComplete.businessNamePlaceholder')}
                    required
                    minLength={2}
                  />
                </div>
              </div>
            )}

            <div className="space-y-2">
              <Label htmlFor="phone">{t('registerComplete.phoneLabel')}</Label>
              <Input
                id="phone"
                type="tel"
                autoComplete="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder={t('registerComplete.phonePlaceholder')}
              />
            </div>

            <LegalAcceptancePanel
              variant="registration"
              accountType={accountType}
              value={acceptedLegal}
              onChange={setAcceptedLegal}
              electronicSigned={electronicSigned}
              onElectronicSignedChange={setElectronicSigned}
              disabled={submitting}
            />

            <Button
              type="submit"
              className="w-full"
              disabled={submitting || !!loadError || !legalComplete}
            >
              {submitting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  {submitMessage}
                </>
              ) : (
                t('registerComplete.submit')
              )}
            </Button>
          </>
        )}
      </form>
    </EntryLayout>
  )
}
