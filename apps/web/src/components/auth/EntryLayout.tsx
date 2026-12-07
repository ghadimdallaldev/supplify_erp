import { useEffect, type ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { SupplifyLogo } from '../SupplifyLogo'
import { LegalFooterLinks } from '../legal/LegalFooterLinks'
import { changeAppLanguage, ensureNamespace } from '../../i18n'
import { cn } from '../../lib/utils'
import './entry.css'

export function EntryLayout({
  children,
  footer,
  welcome = false,
  setup = false,
}: {
  children: ReactNode
  footer?: ReactNode
  welcome?: boolean
  /** Organization setup: sticky story panel on desktop, hidden on small screens, wider form. */
  setup?: boolean
}) {
  const { t, i18n } = useTranslation('auth')
  const arabic = (i18n.resolvedLanguage ?? i18n.language).startsWith('ar')
  useEffect(() => {
    void ensureNamespace('auth')
  }, [])

  return (
    <main
      className={cn(
        'entry-layout',
        welcome && 'entry-layout--welcome',
        setup && 'entry-layout--setup'
      )}
    >
      <section className="entry-story" aria-labelledby="entry-story-title">
        <SupplifyLogo size={40} theme="dark" tagline={false} />
        <div className="entry-story-copy">
          <h2 id="entry-story-title">{t('entry.headline')}</h2>
          <p>{t('entry.story')}</p>
        </div>
        <img className="entry-art" src="/brand/supply-line.svg" alt="" width="640" height="372" />
        <ul className="entry-stages" aria-label={t('entry.supplyLine')}>
          <li>{t('entry.warehouse')}</li>
          <li>{t('entry.delivery')}</li>
          <li>{t('entry.kitchen')}</li>
        </ul>
      </section>
      <section className="entry-panel" aria-label={t('entry.account')}>
        <header className="entry-panel-header">
          <span className="entry-compact-logo">
            <SupplifyLogo size={34} tagline={false} />
          </span>
          <button
            className="entry-language"
            type="button"
            lang={arabic ? 'en' : 'ar'}
            onClick={() => void changeAppLanguage(arabic ? 'en' : 'ar', { skipServerSync: true })}
          >
            {arabic ? 'English' : 'العربية'}
          </button>
        </header>
        <div className="entry-content">{children}</div>
        <footer className="entry-footer">
          {footer}
          <LegalFooterLinks />
        </footer>
      </section>
    </main>
  )
}
