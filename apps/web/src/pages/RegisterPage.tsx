import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { useSearchParams } from 'react-router-dom'
import { Loader2 } from 'lucide-react'
import { EntryLayout } from '../components/auth/EntryLayout'
import { redirectToAuth } from '../lib/authRedirect'
import { storeReferralToken } from '../lib/referralToken'
import { ensureNamespace } from '../i18n'

/** Starts Keycloak registration; preserves supplier referral tokens from `?ref=`. */
export function RegisterPage() {
  const { t } = useTranslation('onboarding')
  const [searchParams] = useSearchParams()

  useEffect(() => {
    void ensureNamespace('onboarding')
  }, [])

  useEffect(() => {
    const ref = searchParams.get('ref')?.trim()
    if (ref) {
      storeReferralToken(ref)
    }
    redirectToAuth('register')
  }, [searchParams])

  return (
    <EntryLayout>
      <h1 className="entry-title">{t('register.redirecting')}</h1>
      <Loader2 aria-hidden className="mt-4 h-6 w-6 animate-spin motion-reduce:animate-none" />
    </EntryLayout>
  )
}
