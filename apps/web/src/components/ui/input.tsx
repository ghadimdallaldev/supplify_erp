import * as React from 'react'
import { cn } from '../../lib/utils'
import { fieldControlClass } from './filter-control'

const Input = React.forwardRef<
  HTMLInputElement,
  React.ComponentProps<'input'> & { error?: boolean }
>(({ className, type, error, ...props }, ref) => {
  return (
    <input
      type={type}
      aria-invalid={error || undefined}
      className={cn(
        fieldControlClass,
        'flex h-10 px-3 py-2 file:border-0 file:bg-transparent file:text-sm file:font-medium',
        error && 'border-red focus-visible:ring-red error',
        (type === 'date' || type === 'time' || type === 'datetime-local') &&
          'appearance-none [&::-webkit-date-and-time-value]:min-h-[1.25em] [&::-webkit-date-and-time-value]:text-start [&::-webkit-datetime-edit]:p-0 [&::-webkit-datetime-edit-fields-wrapper]:p-0',
        className
      )}
      ref={ref}
      {...props}
    />
  )
})
Input.displayName = 'Input'

export { Input }
