import { useEffect, useState } from 'react'
import { Clock, Search, X } from 'lucide-react'
import { Input } from '../ui/input'
import { Button } from '../ui/button'
import { Popover, PopoverAnchor, PopoverContent } from '../ui/popover'
import { cn } from '../../lib/utils'
import {
  useGetSearchHistoryQuery,
  useUpsertSearchHistoryMutation,
  useDeleteSearchHistoryMutation,
  type SearchEntityType,
} from '../../services/api/endpoints/search'

type SearchHistoryDropdownProps = {
  entityType: SearchEntityType
  value: string
  onChange: (value: string) => void
  placeholder?: string
  className?: string
  inputClassName?: string
  'aria-label'?: string
  onDebouncedSearch?: (query: string) => void
}

export function SearchHistoryDropdown({
  entityType,
  value,
  onChange,
  placeholder = 'Search…',
  className,
  inputClassName,
  'aria-label': ariaLabel = 'Search',
  onDebouncedSearch,
}: SearchHistoryDropdownProps) {
  const [open, setOpen] = useState(false)

  const { data } = useGetSearchHistoryQuery({ entityType, limit: 8 })
  const [upsertHistory] = useUpsertSearchHistoryMutation()
  const [deleteHistory] = useDeleteSearchHistoryMutation()

  const history = data?.history ?? []
  const showHistory = open && history.length > 0

  useEffect(() => {
    if (!onDebouncedSearch) return
    const timer = window.setTimeout(() => onDebouncedSearch(value.trim()), 300)
    return () => window.clearTimeout(timer)
  }, [value, onDebouncedSearch])

  const persistSearch = (query: string) => {
    const trimmed = query.trim()
    if (trimmed.length < 2) return
    upsertHistory({ entityType, query: trimmed }).catch(() => {})
  }

  const handleSelect = (query: string) => {
    onChange(query)
    setOpen(false)
    persistSearch(query)
  }

  const handleClearAll = async () => {
    try {
      await deleteHistory({ entityType }).unwrap()
    } catch {
      // non-blocking
    }
  }

  const handleRemove = async (query: string, event: React.MouseEvent) => {
    event.stopPropagation()
    try {
      await deleteHistory({ entityType, query }).unwrap()
    } catch {
      // non-blocking
    }
  }

  return (
    <Popover open={showHistory} onOpenChange={setOpen}>
      <div className={cn('relative min-w-0', className)}>
        <PopoverAnchor asChild>
          <div className="relative w-full">
            <Search
              className="pointer-events-none absolute start-3 top-1/2 size-4 -translate-y-1/2 text-ink-muted"
              aria-hidden
            />
            <Input
              placeholder={placeholder}
              value={value}
              onChange={(e) => onChange(e.target.value)}
              onFocus={() => setOpen(true)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  persistSearch(value)
                  setOpen(false)
                }
                if (e.key === 'Escape') {
                  setOpen(false)
                }
              }}
              className={cn('h-10 ps-10', inputClassName)}
              aria-label={ariaLabel}
              aria-expanded={showHistory}
              aria-haspopup="listbox"
            />
          </div>
        </PopoverAnchor>
        <PopoverContent
          className="w-[var(--radix-popover-trigger-width)] overflow-hidden p-0"
          align="start"
          side="bottom"
          sideOffset={4}
          onOpenAutoFocus={(event) => event.preventDefault()}
        >
          <div role="listbox" aria-label="Recent searches">
            <div className="flex items-center justify-between border-b border-line px-3 py-2">
              <span className="flex items-center gap-1.5 text-xs font-medium text-ink-muted">
                <Clock className="size-3.5" aria-hidden />
                Recent searches
              </span>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                className="h-10 px-2 text-xs sm:h-8"
                onClick={handleClearAll}
              >
                Clear all
              </Button>
            </div>
            <ul className="max-h-56 overflow-y-auto py-1">
              {history.map((entry) => (
                <li key={entry.id}>
                  <div className="flex w-full items-center justify-between gap-2 px-3 hover:bg-surface-mid">
                    <button
                      type="button"
                      role="option"
                      className="min-h-10 min-w-0 flex-1 truncate rounded-md text-start text-sm"
                      onClick={() => handleSelect(entry.query)}
                    >
                      {entry.query}
                    </button>
                    <button
                      type="button"
                      className="grid size-10 shrink-0 place-items-center rounded-md text-ink-muted hover:text-ink sm:size-8"
                      aria-label={`Remove ${entry.query}`}
                      onClick={(e) => handleRemove(entry.query, e)}
                    >
                      <X className="size-4" />
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </PopoverContent>
      </div>
    </Popover>
  )
}
