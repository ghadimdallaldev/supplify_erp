import { useId, useMemo, useState, type ReactNode } from 'react'
import { Trans, useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { Shield, FileText, ExternalLink, ChevronDown, ChevronUp } from 'lucide-react'
import {
  LEGAL_PACK_VERSION,
  type LegalDocumentSlug,
  legalDocumentPath,
  legalDocumentTitleKey,
  legalDocumentShortTitleKey,
  requiredInviteSlugs,
  requiredRegistrationSlugs,
} from '../../lib/legalDocuments'

type Props = {
  variant: 'registration' | 'invite'
  accountType?: 'RESTAURANT' | 'SUPPLIER' | 'CONSUMER' | null
  value: Set<LegalDocumentSlug>
  onChange: (next: Set<LegalDocumentSlug>) => void
  electronicSigned: boolean
  onElectronicSignedChange: (signed: boolean) => void
  disabled?: boolean
  /** `entry` renders a flat checklist for the organization-setup page; `card` is the default. */
  appearance?: 'card' | 'entry'
  /** Entry appearance only: mark unconfirmed rows after a submit attempt. */
  showIncomplete?: boolean
}

type AttestationKey = 'platform' | 'role' | 'policies' | 'mobile'

function toggle(set: Set<LegalDocumentSlug>, slug: LegalDocumentSlug, on: boolean) {
  const next = new Set(set)
  if (on) next.add(slug)
  else next.delete(slug)
  return next
}

export function LegalAcceptancePanel({
  variant,
  accountType,
  value,
  onChange,
  electronicSigned,
  onElectronicSignedChange,
  disabled,
  appearance = 'card',
  showIncomplete = false,
}: Props) {
  const { t } = useTranslation('legal')
  const [expanded, setExpanded] = useState(true)
  const panelId = useId()

  const requiredSlugs = useMemo(() => {
    if (variant === 'invite') return requiredInviteSlugs()
    if (!accountType) return []
    return requiredRegistrationSlugs(accountType)
  }, [variant, accountType])

  const roleDoc = accountType === 'SUPPLIER' ? 'supplier_agreement' : 'restaurant_agreement'
  const isConsumer = accountType === 'CONSUMER'

  const platformOk = value.has('terms_and_conditions') && value.has('privacy_policy')
  const policiesOk =
    isConsumer ||
    (value.has('acceptable_use_policy') &&
      value.has('data_processing_addendum') &&
      value.has('cookie_policy'))
  const roleOk = variant === 'invite' || !accountType || isConsumer || value.has(roleDoc)
  const mobileOk = variant === 'registration' && !isConsumer ? value.has('mobile_app_terms') : true

  const allRequiredAccepted = requiredSlugs.length > 0 && requiredSlugs.every((s) => value.has(s))
  const canSubmit = allRequiredAccepted && electronicSigned

  const setAttestation = (key: AttestationKey, checked: boolean) => {
    if (key === 'platform') {
      let next = new Set(value)
      next = toggle(next, 'terms_and_conditions', checked)
      next = toggle(next, 'privacy_policy', checked)
      onChange(next)
      return
    }
    if (key === 'policies') {
      let next = new Set(value)
      next = toggle(next, 'acceptable_use_policy', checked)
      next = toggle(next, 'data_processing_addendum', checked)
      next = toggle(next, 'cookie_policy', checked)
      onChange(next)
      return
    }
    if (key === 'role' && variant === 'registration' && accountType) {
      onChange(toggle(value, roleDoc, checked))
      return
    }
    if (key === 'mobile' && variant === 'registration') {
      onChange(toggle(value, 'mobile_app_terms', checked))
    }
  }

  const checkboxesDisabled = disabled || (variant === 'registration' && !accountType)

  if (appearance === 'entry') {
    const rows: Array<{
      key: string
      checked: boolean
      rowDisabled: boolean
      testId: string
      onToggle: (checked: boolean) => void
      content: ReactNode
      signature?: boolean
    }> = [
      {
        key: 'platform',
        checked: platformOk,
        rowDisabled: !!checkboxesDisabled,
        testId: 'legal-accept-platform',
        onToggle: (c) => setAttestation('platform', c),
        content: (
          <Trans
            ns="legal"
            i18nKey="acceptance.platform"
            components={{
              terms: <DocLink slug="terms_and_conditions" />,
              privacy: <DocLink slug="privacy_policy" />,
            }}
          />
        ),
      },
    ]
    if (!isConsumer) {
      rows.push({
        key: 'policies',
        checked: policiesOk,
        rowDisabled: !!checkboxesDisabled,
        testId: 'legal-accept-policies',
        onToggle: (c) => setAttestation('policies', c),
        content: (
          <Trans
            ns="legal"
            i18nKey="acceptance.policies"
            components={{
              usage: <DocLink slug="acceptable_use_policy" />,
              processing: <DocLink slug="data_processing_addendum" />,
              cookies: <DocLink slug="cookie_policy" />,
            }}
          />
        ),
      })
    }
    if (variant === 'registration' && accountType && !isConsumer) {
      rows.push({
        key: 'role',
        checked: roleOk,
        rowDisabled: !!disabled,
        testId: 'legal-accept-role',
        onToggle: (c) => setAttestation('role', c),
        content: (
          <Trans
            ns="legal"
            i18nKey="acceptance.role"
            components={{ agreement: <DocLink slug={roleDoc} /> }}
          />
        ),
      })
    }
    if (variant === 'registration' && !isConsumer) {
      rows.push({
        key: 'mobile',
        checked: mobileOk,
        rowDisabled: !!checkboxesDisabled,
        testId: 'legal-accept-mobile',
        onToggle: (c) => setAttestation('mobile', c),
        content: (
          <Trans
            ns="legal"
            i18nKey="acceptance.mobile"
            components={{ agreement: <DocLink slug="mobile_app_terms" /> }}
          />
        ),
      })
    }
    rows.push({
      key: 'electronic',
      checked: electronicSigned,
      rowDisabled: !!disabled,
      testId: 'legal-accept-electronic',
      onToggle: (c) => onElectronicSignedChange(c),
      content: t(
        isConsumer ? 'acceptance.electronicConsumer' : 'acceptance.electronicOrganization'
      ),
      signature: true,
    })

    return (
      <div data-testid="legal-acceptance-panel" className="legal-entry">
        <p className="legal-entry-notice">{t('acceptance.notice')}</p>
        <p className="legal-entry-docs">
          <span className="legal-entry-docs-label">{t('acceptance.documentsLabel')}</span>{' '}
          {requiredSlugs.map((slug, index) => (
            <span key={slug}>
              <Link
                to={legalDocumentPath(slug)}
                target="_blank"
                rel="noopener noreferrer"
                className="legal-entry-doc"
              >
                {t(legalDocumentTitleKey(slug))}
              </Link>
              {index < requiredSlugs.length - 1 ? (
                <span className="legal-entry-sep" aria-hidden>
                  {' · '}
                </span>
              ) : null}
            </span>
          ))}
          <span className="legal-entry-version">
            {' '}
            {t('acceptance.version', { version: LEGAL_PACK_VERSION })}
          </span>
        </p>
        <div className="legal-entry-list">
          {rows.map((row) => (
            <label
              key={row.key}
              className="legal-entry-row"
              data-signature={row.signature || undefined}
              data-missing={(showIncomplete && !row.checked) || undefined}
            >
              <input
                type="checkbox"
                className="legal-entry-check"
                checked={row.checked}
                disabled={row.rowDisabled}
                onChange={(e) => row.onToggle(e.target.checked)}
                data-testid={row.testId}
              />
              <span className="legal-entry-text">{row.content}</span>
            </label>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div
      data-testid="legal-acceptance-panel"
      className="rounded-xl border border-[var(--app-border)] bg-[var(--surface)] shadow-sm overflow-hidden"
    >
      <button
        type="button"
        className="flex w-full items-center justify-between gap-3 px-4 py-3 text-start focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[var(--brand-mid)] sm:px-5"
        onClick={() => setExpanded((e) => !e)}
        aria-expanded={expanded}
        aria-controls={panelId}
      >
        <span className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--brand-pale)]">
            <Shield className="h-5 w-5 text-[var(--brand-mid)]" aria-hidden />
          </span>
          <span>
            <span className="block text-sm font-semibold text-[var(--text)]">
              {t('acceptance.title')}
            </span>
            <span className="block text-xs text-[var(--text-muted)]">
              {t('acceptance.version', { version: LEGAL_PACK_VERSION })}
            </span>
          </span>
        </span>
        {expanded ? (
          <ChevronUp className="h-4 w-4 shrink-0 text-[var(--text-muted)]" />
        ) : (
          <ChevronDown className="h-4 w-4 shrink-0 text-[var(--text-muted)]" />
        )}
      </button>

      <div
        id={panelId}
        hidden={!expanded}
        className="space-y-4 border-t border-[var(--app-border)] px-4 py-4 sm:px-5"
      >
        <p className="text-xs leading-relaxed text-[var(--text-muted)]">{t('acceptance.notice')}</p>

        <ul className="space-y-1.5 text-xs text-[var(--text-muted)]">
          {requiredSlugs.map((slug) => (
            <li key={slug} className="flex items-center gap-2">
              <FileText className="h-3.5 w-3.5 shrink-0" aria-hidden />
              <Link
                to={legalDocumentPath(slug)}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-[var(--brand-mid)] hover:underline inline-flex items-center gap-1"
              >
                {t(legalDocumentTitleKey(slug))}
                <ExternalLink className="h-3 w-3" aria-hidden />
              </Link>
            </li>
          ))}
        </ul>

        <div className="space-y-3">
          <label className="flex cursor-pointer items-start gap-3 rounded-lg border border-[var(--app-border)] p-3 has-[:checked]:border-[var(--brand)] has-[:checked]:bg-[var(--brand-pale)]/40">
            <input
              type="checkbox"
              className="mt-1 h-4 w-4 shrink-0 rounded border-[var(--app-border)]"
              checked={platformOk}
              disabled={checkboxesDisabled}
              onChange={(e) => setAttestation('platform', e.target.checked)}
              data-testid="legal-accept-platform"
            />
            <span className="text-sm text-[var(--text)]">
              <Trans
                ns="legal"
                i18nKey="acceptance.platform"
                components={{
                  terms: <DocLink slug="terms_and_conditions" />,
                  privacy: <DocLink slug="privacy_policy" />,
                }}
              />
            </span>
          </label>

          {!isConsumer && (
            <label className="flex cursor-pointer items-start gap-3 rounded-lg border border-[var(--app-border)] p-3 has-[:checked]:border-[var(--brand)] has-[:checked]:bg-[var(--brand-pale)]/40">
              <input
                type="checkbox"
                className="mt-1 h-4 w-4 shrink-0 rounded border-[var(--app-border)]"
                checked={policiesOk}
                disabled={checkboxesDisabled}
                onChange={(e) => setAttestation('policies', e.target.checked)}
                data-testid="legal-accept-policies"
              />
              <span className="text-sm text-[var(--text)]">
                <Trans
                  ns="legal"
                  i18nKey="acceptance.policies"
                  components={{
                    usage: <DocLink slug="acceptable_use_policy" />,
                    processing: <DocLink slug="data_processing_addendum" />,
                    cookies: <DocLink slug="cookie_policy" />,
                  }}
                />
              </span>
            </label>
          )}

          {variant === 'registration' && accountType && !isConsumer && (
            <label className="flex cursor-pointer items-start gap-3 rounded-lg border border-[var(--app-border)] p-3 has-[:checked]:border-[var(--brand)] has-[:checked]:bg-[var(--brand-pale)]/40">
              <input
                type="checkbox"
                className="mt-1 h-4 w-4 shrink-0 rounded border-[var(--app-border)]"
                checked={roleOk}
                disabled={disabled}
                onChange={(e) => setAttestation('role', e.target.checked)}
                data-testid="legal-accept-role"
              />
              <span className="text-sm text-[var(--text)]">
                <Trans
                  ns="legal"
                  i18nKey="acceptance.role"
                  components={{ agreement: <DocLink slug={roleDoc} /> }}
                />
              </span>
            </label>
          )}

          {variant === 'registration' && !isConsumer && (
            <label className="flex cursor-pointer items-start gap-3 rounded-lg border border-[var(--app-border)] p-3 has-[:checked]:border-[var(--brand)] has-[:checked]:bg-[var(--brand-pale)]/40">
              <input
                type="checkbox"
                className="mt-1 h-4 w-4 shrink-0 rounded border-[var(--app-border)]"
                checked={mobileOk}
                disabled={checkboxesDisabled}
                onChange={(e) => setAttestation('mobile', e.target.checked)}
                data-testid="legal-accept-mobile"
              />
              <span className="text-sm text-[var(--text)]">
                <Trans
                  ns="legal"
                  i18nKey="acceptance.mobile"
                  components={{ agreement: <DocLink slug="mobile_app_terms" /> }}
                />
              </span>
            </label>
          )}

          <label className="flex cursor-pointer items-start gap-3 rounded-lg border-2 border-[var(--brand)]/30 bg-[var(--brand-ultra)] p-3 has-[:checked]:border-[var(--brand)]">
            <input
              type="checkbox"
              className="mt-1 h-4 w-4 shrink-0 rounded border-[var(--app-border)]"
              checked={electronicSigned}
              disabled={disabled}
              onChange={(e) => onElectronicSignedChange(e.target.checked)}
              data-testid="legal-accept-electronic"
            />
            <span className="text-sm font-medium text-[var(--text)]">
              {t(
                isConsumer ? 'acceptance.electronicConsumer' : 'acceptance.electronicOrganization'
              )}
            </span>
          </label>
        </div>

        {!canSubmit && (accountType || variant === 'invite') && (
          <p className="text-xs text-amber-800 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2">
            {t('acceptance.completeRequired')}
          </p>
        )}
      </div>
    </div>
  )
}

/** Confirmed vs total checkboxes, matching what the panel renders for this variant. */
export function legalAttestationProgress(
  variant: 'registration' | 'invite',
  accountType: 'RESTAURANT' | 'SUPPLIER' | 'CONSUMER' | null,
  accepted: Set<LegalDocumentSlug>,
  electronicSigned: boolean
): { done: number; total: number } {
  const isConsumer = accountType === 'CONSUMER'
  const roleDoc: LegalDocumentSlug =
    accountType === 'SUPPLIER' ? 'supplier_agreement' : 'restaurant_agreement'
  const checks: boolean[] = [accepted.has('terms_and_conditions') && accepted.has('privacy_policy')]
  if (!isConsumer) {
    checks.push(
      accepted.has('acceptable_use_policy') &&
        accepted.has('data_processing_addendum') &&
        accepted.has('cookie_policy')
    )
  }
  if (variant === 'registration' && accountType && !isConsumer) checks.push(accepted.has(roleDoc))
  if (variant === 'registration' && !isConsumer) checks.push(accepted.has('mobile_app_terms'))
  checks.push(electronicSigned)
  return { done: checks.filter(Boolean).length, total: checks.length }
}

export function isLegalAcceptanceComplete(
  variant: 'registration' | 'invite',
  accountType: 'RESTAURANT' | 'SUPPLIER' | 'CONSUMER' | null,
  accepted: Set<LegalDocumentSlug>,
  electronicSigned: boolean
): boolean {
  const required =
    variant === 'invite'
      ? requiredInviteSlugs()
      : accountType
        ? requiredRegistrationSlugs(accountType)
        : []
  return electronicSigned && required.every((s) => accepted.has(s))
}

function DocLink({ slug }: { slug: LegalDocumentSlug }) {
  const { t } = useTranslation('legal')
  return (
    <Link
      to={legalDocumentPath(slug)}
      target="_blank"
      rel="noopener noreferrer"
      className="font-medium text-[var(--brand-mid)] hover:underline inline-flex items-center gap-0.5"
      onClick={(e) => e.stopPropagation()}
    >
      {t(legalDocumentShortTitleKey(slug))}
      <ExternalLink className="h-3 w-3" aria-hidden />
    </Link>
  )
}
