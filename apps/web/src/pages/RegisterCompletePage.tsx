import { useEffect, useRef, useState } from 'react'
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
import { ArrowRight, Building2, Check, Loader2, Store, Truck, UserRound } from 'lucide-react'
import type { FetchBaseQueryError } from '@reduxjs/toolkit/query'
import {
  LegalAcceptancePanel,
  isLegalAcceptanceComplete,
  legalAttestationProgress,
} from '../components/legal/LegalAcceptancePanel'
import { cn } from '../lib/utils'
import '../components/auth/setup.css'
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
  const [attempted, setAttempted] = useState(false)
  const errorRef = useRef<HTMLDivElement>(null)

  const legalComplete = isLegalAcceptanceComplete(
    'registration',
    accountType,
    acceptedLegal,
    electronicSigned
  )

  useEffect(() => {
    void ensureNamespace('onboarding')
    void ensureNamespace('auth')
    void ensureNamespace('legal')
  }, [])

  // Errors render next to the submit button; move focus there so they are announced and seen.
  useEffect(() => {
    if (error) errorRef.current?.focus()
  }, [error])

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
    setAttempted(true)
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

  const roles: Array<{
    value: AccountType
    label: string
    description: string
    Icon: typeof Store
  }> = [
    {
      value: 'RESTAURANT',
      label: t('registerComplete.restaurant'),
      description: t('registerComplete.roles.restaurant'),
      Icon: Store,
    },
    {
      value: 'SUPPLIER',
      label: t('registerComplete.supplier'),
      description: t('registerComplete.roles.supplier'),
      Icon: Truck,
    },
    {
      value: 'CONSUMER',
      label: entryT('entry.shopper'),
      description: t('registerComplete.roles.shopper'),
      Icon: UserRound,
    },
  ]
  const detailsDone =
    accountType === 'CONSUMER' || (accountType !== null && businessName.trim().length >= 2)
  const legalProgress = legalAttestationProgress(
    'registration',
    accountType,
    acceptedLegal,
    electronicSigned
  )
  const stepState = (done: boolean, reachable: boolean) =>
    done ? 'done' : reachable ? 'current' : 'upcoming'

  return (
    <EntryLayout setup>
      <h1 className="entry-title setup-title">{t('registerComplete.title')}</h1>
      <p className="entry-description">{t('registerComplete.description')}</p>
      <form onSubmit={handleSubmit} className="setup-form">
        {loadError && (
          <div className="setup-load-error">
            <Alert variant="destructive">
              <AlertDescription>{loadError}</AlertDescription>
            </Alert>
            <Button variant="outline" type="button" onClick={() => void refetchStatus()}>
              {entryT('entry.retrySetup')}
            </Button>
          </div>
        )}

        <ol className="setup-steps">
          <li className="setup-step" data-state={stepState(accountType !== null, true)}>
            <StepMarker index={1} />
            <fieldset className="setup-step-body">
              <legend className="setup-step-title">{t('registerComplete.steps.role')}</legend>
              <div className="setup-roles">
                {roles.map(({ value, label, description, Icon }) => (
                  <label
                    key={value}
                    className="setup-role"
                    data-role={value.toLowerCase()}
                    data-selected={accountType === value || undefined}
                  >
                    <input
                      type="radio"
                      name="accountType"
                      value={value}
                      className="setup-role-input"
                      checked={accountType === value}
                      onChange={() => setAccountType(value)}
                      disabled={submitting}
                    />
                    <span className="setup-role-icon" aria-hidden>
                      <Icon size={20} strokeWidth={1.75} />
                    </span>
                    <span className="setup-role-copy">
                      <span className="setup-role-label">{label}</span>
                      <span className="setup-role-description">{description}</span>
                    </span>
                    <span className="setup-role-check" aria-hidden>
                      <Check size={13} strokeWidth={3} />
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>
          </li>

          <li className="setup-step" data-state={stepState(detailsDone, accountType !== null)}>
            <StepMarker index={2} />
            <div className="setup-step-body">
              <h2 className="setup-step-title">
                {accountType === 'CONSUMER'
                  ? t('registerComplete.steps.detailsShopper')
                  : t('registerComplete.steps.details')}
              </h2>
              {accountType ? (
                <div className="setup-reveal setup-fields">
                  {accountType !== 'CONSUMER' && (
                    <div className="space-y-2">
                      <Label htmlFor="businessName">
                        {t('registerComplete.businessNameLabel')}
                      </Label>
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
                </div>
              ) : (
                <p className="setup-step-locked">{t('registerComplete.steps.locked')}</p>
              )}
            </div>
          </li>

          <li className="setup-step" data-state={stepState(legalComplete, accountType !== null)}>
            <StepMarker index={3} />
            <div className="setup-step-body">
              <div className="setup-step-head">
                <h2 className="setup-step-title">{t('registerComplete.steps.agreements')}</h2>
                {accountType ? (
                  <span className="setup-step-count" aria-live="polite">
                    {t('registerComplete.steps.progress', legalProgress)}
                  </span>
                ) : null}
              </div>
              {accountType ? (
                <div className="setup-reveal setup-reveal--late">
                  <LegalAcceptancePanel
                    variant="registration"
                    appearance="entry"
                    showIncomplete={attempted}
                    accountType={accountType}
                    value={acceptedLegal}
                    onChange={setAcceptedLegal}
                    electronicSigned={electronicSigned}
                    onElectronicSignedChange={setElectronicSigned}
                    disabled={submitting}
                  />
                </div>
              ) : (
                <p className="setup-step-locked">{t('registerComplete.steps.locked')}</p>
              )}
            </div>
          </li>
        </ol>

        <div className="setup-submit-area">
          {error && (
            <div ref={errorRef} tabIndex={-1} className="setup-error">
              <Alert variant="destructive">
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            </div>
          )}
          <Button
            type="submit"
            className={cn('setup-submit', submitting && 'is-busy')}
            disabled={submitting || !!loadError}
          >
            {submitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
                {submitMessage}
              </>
            ) : (
              <>
                {t('registerComplete.submit')}
                <ArrowRight className="entry-arrow h-4 w-4" aria-hidden />
              </>
            )}
          </Button>
        </div>
      </form>
    </EntryLayout>
  )
}

function StepMarker({ index }: { index: number }) {
  return (
    <span className="setup-step-marker" aria-hidden>
      <span className="setup-step-number">{index}</span>
      <Check className="setup-step-tick" size={14} strokeWidth={3} />
    </span>
  )
}
