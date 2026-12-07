import { useCallback, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { AlertTriangle, Loader2, Trash2 } from 'lucide-react'
import { Button } from '../components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card'
import { Input } from '../components/ui/input'
import { Label } from '../components/ui/label'
import { Alert, AlertDescription } from '../components/ui/alert'
import { PageHeader } from '../components/ui/page-header'
import { LegalFooterLinks } from '../components/legal/LegalFooterLinks'
import { useGetMeQuery } from '../services/api'
import { apiUrl } from '../lib/apiBase'
import { redirectToAuth, redirectToLogout } from '../lib/authRedirect'

type RetentionSummary = {
  deleted: string[]
  anonymized: string[]
  retained: string[]
}

type OwnershipBlocker = {
  code: string
  workspaceType: 'SUPPLIER' | 'RESTAURANT'
  organizationId: string
  organizationName: string
  message: string
}

type DeletionStatus = {
  canDelete: boolean
  alreadyDeleted?: boolean
  blockers: OwnershipBlocker[]
  retention: RetentionSummary
  user?: { id: string; email?: string; role?: string; displayName?: string }
}

async function accountApi<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(apiUrl(path), {
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
      'X-Requested-With': 'Supplify',
      ...(init?.headers || {}),
    },
    ...init,
  })
  const body = await res.json().catch(() => ({}))
  if (!res.ok) {
    const err = new Error(body?.error?.message || 'Request failed') as Error & {
      code?: string
      details?: unknown
      status?: number
    }
    err.code = body?.error?.name
    err.details = body?.error?.details
    err.status = res.status
    throw err
  }
  return body.data as T
}

export function AccountDeletionPage() {
  const { t } = useTranslation('legal')
  const { t: common } = useTranslation('common')
  const { data: me, isLoading: meLoading, isError: meError } = useGetMeQuery()
  const [status, setStatus] = useState<DeletionStatus | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [confirmText, setConfirmText] = useState('')
  const [closeConfirm, setCloseConfirm] = useState<Record<string, string>>({})
  const [newOwnerId, setNewOwnerId] = useState<Record<string, string>>({})
  const [done, setDone] = useState(false)

  const isAuthenticated = Boolean(me) && !meError

  const refreshStatus = useCallback(async () => {
    if (!isAuthenticated) return
    setLoading(true)
    setError(null)
    try {
      const data = await accountApi<DeletionStatus>('/api/account/deletion-status')
      setStatus(data)
    } catch (e) {
      setError(e instanceof Error ? e.message : t('deletion.statusError'))
    } finally {
      setLoading(false)
    }
  }, [isAuthenticated, t])

  useEffect(() => {
    void refreshStatus()
  }, [refreshStatus])

  const handleLogin = () => {
    redirectToAuth('login', `${window.location.origin}/account/delete`)
  }

  const handleDelete = async () => {
    if (confirmText !== 'DELETE') {
      setError(t('deletion.confirm'))
      return
    }
    setLoading(true)
    setError(null)
    try {
      await accountApi('/api/account', {
        method: 'DELETE',
        body: JSON.stringify({ confirmation: 'DELETE' }),
      })
      setDone(true)
      redirectToLogout()
    } catch (e) {
      const err = e as Error & { code?: string; details?: { blockers?: OwnershipBlocker[] } }
      if (err.code === 'ORG_OWNER_MUST_TRANSFER_OR_CLOSE' && err.details?.blockers) {
        setStatus((prev) =>
          prev
            ? { ...prev, canDelete: false, blockers: err.details!.blockers as OwnershipBlocker[] }
            : prev
        )
      }
      setError(err.message || t('deletion.deleteError'))
    } finally {
      setLoading(false)
    }
  }

  const handleTransfer = async (blocker: OwnershipBlocker) => {
    const target = newOwnerId[blocker.organizationId]?.trim()
    if (!target) {
      setError(t('deletion.ownerRequired'))
      return
    }
    setLoading(true)
    setError(null)
    try {
      await accountApi('/api/account/transfer-ownership', {
        method: 'POST',
        body: JSON.stringify({
          organizationId: blocker.organizationId,
          workspaceType: blocker.workspaceType,
          newOwnerUserId: target,
        }),
      })
      await refreshStatus()
    } catch (e) {
      setError(e instanceof Error ? e.message : t('deletion.transferError'))
    } finally {
      setLoading(false)
    }
  }

  const handleCloseOrg = async (blocker: OwnershipBlocker) => {
    setLoading(true)
    setError(null)
    try {
      await accountApi('/api/account/close-organization', {
        method: 'POST',
        body: JSON.stringify({
          organizationId: blocker.organizationId,
          workspaceType: blocker.workspaceType,
          confirmationName: closeConfirm[blocker.organizationId] || '',
          reason: 'user_requested_before_account_deletion',
        }),
      })
      await refreshStatus()
    } catch (e) {
      setError(e instanceof Error ? e.message : t('deletion.closeError'))
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="min-h-dvh bg-[#f7f4ed]">
      <div className="mx-auto flex max-w-3xl flex-col gap-5 px-4 py-8 sm:px-6 sm:py-12">
        <PageHeader
          title={t('deletion.title')}
          description={t('deletion.description')}
          breadcrumb={
            <Link to="/legal" className="text-[var(--brand-mid)] hover:underline">
              {t('document.legalCenter')}
            </Link>
          }
        />

        {meLoading ? (
          <div role="status" className="flex items-center gap-2 text-sm text-muted-foreground">
            <Loader2 className="h-4 w-4 motion-safe:animate-spin" aria-hidden />{' '}
            {t('deletion.checking')}
          </div>
        ) : !isAuthenticated ? (
          <Card className="rounded-2xl">
            <CardHeader>
              <CardTitle>{t('deletion.signInTitle')}</CardTitle>
              <CardDescription>{t('deletion.signInDescription')}</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-3">
              <Button className="min-h-11 sm:self-start" onClick={handleLogin}>
                {t('deletion.continue')}
              </Button>
              <p className="text-sm text-muted-foreground">{t('deletion.returnHint')}</p>
              <Link className="text-sm underline" to="/legal/privacy_policy">
                {t('deletion.privacy')}
              </Link>
            </CardContent>
          </Card>
        ) : done ? (
          <Alert>
            <AlertDescription>{t('deletion.done')}</AlertDescription>
          </Alert>
        ) : (
          <Card className="min-w-0 rounded-2xl">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Trash2 className="h-5 w-5 text-[var(--red)]" aria-hidden />{' '}
                {t('deletion.confirmTitle')}
              </CardTitle>
              <CardDescription>
                {t('deletion.signedIn', { email: status?.user?.email || me?.email })}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {error ? (
                <Alert variant="destructive">
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              ) : null}

              {loading && !status ? (
                <div role="status" className="flex items-center gap-2 text-sm">
                  <Loader2 className="h-4 w-4 motion-safe:animate-spin" aria-hidden />{' '}
                  {t('deletion.loading')}
                </div>
              ) : null}

              {error && !status && (
                <Button variant="outline" onClick={() => void refreshStatus()}>
                  {common('actions.retry')}
                </Button>
              )}

              {status?.retention && (
                <div className="grid gap-3 text-sm sm:grid-cols-3">
                  {(['deleted', 'anonymized', 'retained'] as const).map((kind) => (
                    <section
                      key={kind}
                      className="rounded-xl border border-[var(--app-border)] bg-[var(--app-bg-subtle)] px-3.5 py-3"
                    >
                      <h2 className="font-medium">{t('deletion.retention.' + kind)}</h2>
                      <ul className="mt-1 list-disc space-y-1 ps-4 text-muted-foreground">
                        {status.retention[kind].map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </section>
                  ))}
                </div>
              )}

              {status?.blockers?.length ? (
                <div className="space-y-4 rounded-xl border border-[var(--amber-mid)]/35 bg-[var(--amber-pale)] p-4">
                  <div className="flex items-start gap-2">
                    <AlertTriangle
                      className="mt-0.5 size-4 shrink-0 text-[var(--amber)]"
                      aria-hidden
                    />
                    <p className="text-sm">{t('deletion.ownership')}</p>
                  </div>
                  {status.blockers.map((blocker) => (
                    <div
                      key={blocker.organizationId}
                      className="space-y-3 rounded border bg-background p-3"
                    >
                      <p className="font-medium">
                        {blocker.organizationName} ({blocker.workspaceType})
                      </p>
                      <div className="space-y-2">
                        <Label htmlFor={`owner-${blocker.organizationId}`}>
                          {t('deletion.ownerId')}
                        </Label>
                        <Input
                          id={`owner-${blocker.organizationId}`}
                          value={newOwnerId[blocker.organizationId] || ''}
                          onChange={(e) =>
                            setNewOwnerId((prev) => ({
                              ...prev,
                              [blocker.organizationId]: e.target.value,
                            }))
                          }
                          placeholder="xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx"
                        />
                        <Button
                          variant="secondary"
                          disabled={loading}
                          onClick={() => void handleTransfer(blocker)}
                        >
                          {t('deletion.transfer')}
                        </Button>
                      </div>
                      <div className="space-y-2 border-t pt-3">
                        <Label htmlFor={`close-${blocker.organizationId}`}>
                          {t('deletion.closeName')}
                        </Label>
                        <Input
                          id={`close-${blocker.organizationId}`}
                          value={closeConfirm[blocker.organizationId] || ''}
                          onChange={(e) =>
                            setCloseConfirm((prev) => ({
                              ...prev,
                              [blocker.organizationId]: e.target.value,
                            }))
                          }
                          placeholder={blocker.organizationName}
                        />
                        <Button
                          variant="destructive"
                          disabled={loading}
                          onClick={() => void handleCloseOrg(blocker)}
                        >
                          {t('deletion.close')}
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : null}

              {status?.canDelete ? (
                <div className="space-y-3 rounded-xl border border-[var(--red)]/30 p-4">
                  <Label htmlFor="confirm-delete">{t('deletion.confirm')}</Label>
                  <Input
                    id="confirm-delete"
                    value={confirmText}
                    onChange={(e) => setConfirmText(e.target.value)}
                    autoComplete="off"
                    dir="ltr"
                  />
                  <Button
                    variant="destructive"
                    disabled={loading || confirmText !== 'DELETE'}
                    onClick={() => void handleDelete()}
                  >
                    {loading ? (
                      <Loader2 className="h-4 w-4 motion-safe:animate-spin" aria-hidden />
                    ) : null}
                    {t('deletion.finalAction')}
                  </Button>
                </div>
              ) : null}

              <p className="text-xs text-muted-foreground">
                {t('deletion.help')}{' '}
                <Link className="underline" to="/legal/privacy_policy">
                  {t('deletion.privacy')}
                </Link>
                .
              </p>
            </CardContent>
          </Card>
        )}

        <LegalFooterLinks />
      </div>
    </main>
  )
}
