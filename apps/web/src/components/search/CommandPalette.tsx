import { useEffect, useRef, useState } from 'react'
import { ArrowDown, ArrowUp, CornerDownLeft } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import type { SidebarNavSectionConfig } from '../sidebar/sidebarNavConfig'
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandShortcut,
} from '../ui/command'

type CommandPaletteProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  sections: SidebarNavSectionConfig[]
  shortcutDisabled?: boolean
}

export function CommandPalette({
  open,
  onOpenChange,
  sections,
  shortcutDisabled = false,
}: CommandPaletteProps) {
  const navigate = useNavigate()
  const { t } = useTranslation('navigation')
  const [query, setQuery] = useState('')
  const openFromShortcut = useRef(false)

  useEffect(() => {
    if (!open) {
      openFromShortcut.current = false
      setQuery('')
    }
  }, [open])
  useEffect(() => {
    if (shortcutDisabled) return
    function onKeyDown(event: KeyboardEvent) {
      if (
        event.defaultPrevented ||
        event.repeat ||
        event.isComposing ||
        event.altKey ||
        event.shiftKey ||
        event.key.toLowerCase() !== 'k' ||
        !(event.metaKey || event.ctrlKey)
      )
        return
      event.preventDefault()
      if (!open) openFromShortcut.current = true
      onOpenChange(!open)
    }

    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [open, onOpenChange, shortcutDisabled])

  return (
    <CommandDialog
      open={open}
      onOpenChange={onOpenChange}
      title={t('header.openCommandPalette')}
      instant={openFromShortcut.current}
    >
      <CommandInput
        aria-label={t('command.searchPages')}
        placeholder={t('command.searchPages')}
        value={query}
        onValueChange={setQuery}
        endHint={
          <kbd className="workspace-keycap" aria-hidden>
            Esc
          </kbd>
        }
      />
      <CommandList>
        <CommandEmpty>
          <p className="break-words px-4 font-medium text-ink">
            {query.trim()
              ? t('command.noResultsFor', { query: query.trim() })
              : t('command.noResults')}
          </p>
          <p className="mt-1 px-4 text-ink-muted">{t('command.tryAnotherSearch')}</p>
        </CommandEmpty>
        {sections.map((section) => {
          const group = section.labelKey ? t(section.labelKey) : section.label
          return (
            <CommandGroup key={section.labelKey ?? section.label} heading={group}>
              {section.items.map(({ nameKey, name, href, icon: Icon }) => {
                const label = nameKey ? t(nameKey) : name
                const keywords = nameKey
                  ? t(`command.keywords.${nameKey}`, { defaultValue: '' })
                  : ''
                return (
                  <CommandItem
                    className="group min-h-11"
                    key={href}
                    value={href}
                    keywords={[label ?? '', keywords, group ?? '']}
                    onSelect={() => {
                      onOpenChange(false)
                      navigate(href)
                    }}
                  >
                    <span className="command-item-icon" aria-hidden>
                      <Icon className="size-4" />
                    </span>
                    <span className="min-w-0 flex-1 break-words font-medium">{label}</span>
                    <span
                      className="hidden max-w-36 truncate text-end font-mono text-2xs text-ink-muted sm:block"
                      dir="ltr"
                      aria-hidden
                    >
                      {href.replace(/^\/app/, '') || '/'}
                    </span>
                    <CommandShortcut className="invisible group-aria-selected:visible" aria-hidden>
                      <CornerDownLeft className="size-3 rtl:-scale-x-100" />
                    </CommandShortcut>
                  </CommandItem>
                )
              })}
            </CommandGroup>
          )
        })}
      </CommandList>
      <div className="workspace-command-hints hidden sm:flex" aria-hidden>
        <span>
          <kbd>
            <ArrowUp size={12} />
          </kbd>
          <kbd>
            <ArrowDown size={12} />
          </kbd>
          {t('command.navigate')}
        </span>
        <span>
          <kbd>
            <CornerDownLeft className="size-3 rtl:-scale-x-100" />
          </kbd>
          {t('command.select')}
        </span>
        <span className="ms-auto">
          <kbd>Esc</kbd>
          {t('command.close')}
        </span>
      </div>
    </CommandDialog>
  )
}
