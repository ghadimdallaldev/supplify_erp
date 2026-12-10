import * as React from 'react'
import { cn } from '../../lib/utils'

export interface SwitchProps extends React.InputHTMLAttributes<HTMLInputElement> {
  checked?: boolean
  onCheckedChange?: (checked: boolean) => void
}

export const Switch = React.forwardRef<HTMLInputElement, SwitchProps>(
  ({ className, checked, onCheckedChange, ...props }, ref) => {
    return (
      <label className="relative inline-flex min-h-10 cursor-pointer items-center has-[:disabled]:cursor-not-allowed has-[:disabled]:opacity-50 sm:min-h-0">
        <input
          type="checkbox"
          className={cn('peer sr-only', className)}
          checked={checked}
          onChange={(event) => onCheckedChange?.(event.target.checked)}
          ref={ref}
          {...props}
        />
        <span
          aria-hidden
          className="h-5 w-9 rounded-full border border-control bg-surface-mid transition-colors duration-ui ease-out peer-checked:border-transparent peer-checked:bg-brand-solid peer-focus-visible:ring-2 peer-focus-visible:ring-ring peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-surface peer-aria-invalid:border-red"
        />
        <span
          aria-hidden
          className="pointer-events-none absolute start-0 top-1/2 size-3.5 -translate-y-1/2 translate-x-1 rounded-full bg-ink-muted transition-[transform,background-color] duration-ui ease-out peer-checked:translate-x-[18px] peer-checked:bg-on-brand rtl:-translate-x-1 rtl:peer-checked:-translate-x-[18px]"
        />
      </label>
    )
  }
)
Switch.displayName = 'Switch'
