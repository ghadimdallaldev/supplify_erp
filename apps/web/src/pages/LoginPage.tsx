import { useEffect, useState } from 'react'
import { ArrowRight, LockKeyhole, Plus } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { EntryLayout } from '../components/auth/EntryLayout'
import { Button } from '../components/ui/button'
import { Alert, AlertDescription } from '../components/ui/alert'
import { PageLoading } from '../components/ui/page-loading'
import { redirectToAuth, redirectToLogout, isEmbeddedFrame } from '../lib/authRedirect'
import { ensureNamespace } from '../i18n'
import { sanitizeReturnTo } from '../lib/returnTo'

function getInviteReturnUrl() {
  const params = new URLSearchParams(window.location.search)
  const token = params.get('token')
  const type = params.get('type')
  if (!token || !type) {
    const returnTo = sanitizeReturnTo(params.get('returnTo'))
    return returnTo ? new URL(returnTo, window.location.origin).toString() : undefined
  }
  const inviteUrl = new URL('/invite', window.location.origin)
  inviteUrl.searchParams.set('token', token)
  inviteUrl.searchParams.set('type', type)
  return inviteUrl.toString()
}

export function LoginPage() {
  const { t, ready } = useTranslation('auth')
  const [pending, setPending] = useState<'login' | 'register' | null>(null)
  const inEmbeddedFrame = isEmbeddedFrame()
  const params = new URLSearchParams(window.location.search)
  const errorParam = params.get('error')
  const inviteRegistered = params.get('registered') === '1'
  const expired = params.get('expired') === 'true'
  const verificationRequired = !inviteRegistered && !expired && errorParam === 'email_not_verified'
  const error = expired ? t('sessionExpired') : errorParam ? t('authFailed') : null

  useEffect(() => {
    void ensureNamespace('auth')
  }, [])

  useEffect(() => {
    if (verificationRequired && !inEmbeddedFrame) {
      setPending('login')
      redirectToAuth('login', getInviteReturnUrl())
    }
  }, [verificationRequired, inEmbeddedFrame])

  const startAuth = (flow: 'login' | 'register') => {
    if (inEmbeddedFrame || pending) return
    setPending(flow)
    redirectToAuth(flow, getInviteReturnUrl())
  }

  if (!ready) return <PageLoading />

  return (
    <EntryLayout
      welcome
      footer={
        <>
          <a href="/demo/">{t('entry.demo')}</a>
          <button type="button" onClick={() => redirectToLogout()}>
            {t('entry.endSession')}
          </button>
        </>
      }
    >
      <div data-testid="login-page">
        <h1 className="entry-title">{t('entry.title')}</h1>
        <p className="entry-description">{t('entry.description')}</p>

        {inEmbeddedFrame && (
          <Alert className="entry-alert">
            <AlertDescription>
              {t('entry.embedded')}{' '}
              <a
                href={window.location.pathname + window.location.search}
                target="_blank"
                rel="noopener noreferrer"
              >
                {t('entry.openBrowser')}
              </a>
            </AlertDescription>
          </Alert>
        )}
        {inviteRegistered ? (
          <Alert className="entry-alert">
            <AlertDescription>{t('inviteRegistered')}</AlertDescription>
          </Alert>
        ) : verificationRequired || error ? (
          <Alert variant={verificationRequired ? 'default' : 'destructive'} className="entry-alert">
            <AlertDescription>
              {verificationRequired ? t('emailNotVerified') : error}
            </AlertDescription>
          </Alert>
        ) : null}

        <div className="entry-actions" aria-busy={pending !== null}>
          <Button
            data-testid="login-button"
            onClick={() => startAuth('login')}
            disabled={pending !== null || inEmbeddedFrame}
            className="entry-primary"
          >
            {t(pending === 'login' ? 'entry.opening' : 'entry.signIn')}
            <ArrowRight className="entry-arrow" size={19} aria-hidden />
          </Button>
          <Button
            type="button"
            variant="outline"
            onClick={() => startAuth('register')}
            disabled={pending !== null || inEmbeddedFrame}
            className="entry-secondary"
          >
            {t(pending === 'register' ? 'entry.opening' : 'createAccount')}
            <Plus size={19} aria-hidden />
          </Button>
        </div>
        <p className="entry-assurance">
          <LockKeyhole size={15} aria-hidden />
          {t('entry.secure')}
        </p>
      </div>
    </EntryLayout>
  )
}
