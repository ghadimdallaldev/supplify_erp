import { useEffect } from 'react'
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
      onOpenChange(!open)
    }

    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [open, onOpenChange, shortcutDisabled])

  return (
    <CommandDialog open={open} onOpenChange={onOpenChange} title={t('header.openCommandPalette')}>
      <CommandInput aria-label={t('command.searchPages')} placeholder={t('command.searchPages')} />
      <CommandList>
        <CommandEmpty>{t('command.noResults')}</CommandEmpty>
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
                    key={href}
                    value={href}
                    keywords={[label ?? '', keywords, group ?? '']}
                    onSelect={() => {
                      onOpenChange(false)
                      navigate(href)
                    }}
                  >
                    <span className="command-item-icon" aria-hidden>
                      <Icon size={16} />
                    </span>
                    <span className="min-w-0 break-words">{label}</span>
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
            <CornerDownLeft size={12} />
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
