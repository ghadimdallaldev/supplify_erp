import * as React from 'react'
import { cn } from '../../lib/utils'
import { ChevronDown } from 'lucide-react'
import { fieldControlClass } from './filter-control'

const SelectContext = React.createContext<{
  value?: string
  onValueChange?: (value: string) => void
}>({})

const SelectOptionsContext = React.createContext<React.ReactNode>(null)

function getDisplayName(type: unknown): string | undefined {
  if (!type || (typeof type !== 'function' && typeof type !== 'object')) return undefined
  const t = type as { displayName?: string; name?: string }
  return t.displayName || t.name
}

function collectSelectContent(children: React.ReactNode): React.ReactNode {
  let content: React.ReactNode = null
  React.Children.forEach(children, (child) => {
    if (React.isValidElement(child) && getDisplayName(child.type) === 'SelectContent') {
      content = child.props.children
    }
  })
  return content
}

const Select = ({
  value,
  onValueChange,
  children,
  ...props
}: {
  value?: string
  onValueChange?: (value: string) => void
  children: React.ReactNode
} & React.HTMLAttributes<HTMLDivElement>) => {
  const options = React.useMemo(() => collectSelectContent(children), [children])
  const visibleChildren = React.Children.map(children, (child) => {
    if (React.isValidElement(child) && getDisplayName(child.type) === 'SelectContent') {
      return null
    }
    return child
  })

  return (
    <SelectContext.Provider value={{ value, onValueChange }}>
      <SelectOptionsContext.Provider value={options}>
        <div {...props} className={cn('min-w-0', props.className)}>
          {visibleChildren}
        </div>
      </SelectOptionsContext.Provider>
    </SelectContext.Provider>
  )
}

const SelectTrigger = React.forwardRef<
  HTMLSelectElement,
  React.ComponentProps<'select'> & {
    placeholder?: string
  }
>(({ className, children, placeholder, value, onChange, ...props }, ref) => {
  const context = React.useContext(SelectContext)
  const options = React.useContext(SelectOptionsContext)
  const selectValue = context.value !== undefined ? context.value : value
  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    if (context.onValueChange) {
      context.onValueChange(e.target.value)
    }
    if (onChange) {
      onChange(e)
    }
  }

  return (
    <div className="relative min-w-0">
      <select
        ref={ref}
        value={selectValue ?? ''}
        onChange={handleChange}
        className={cn(
          fieldControlClass,
          'field-select flex h-10 cursor-pointer appearance-none py-2 ps-3 pe-10',
          className
        )}
        {...props}
      >
        {placeholder && <option value="">{placeholder}</option>}
        {options}
        {!options && children}
      </select>
      <ChevronDown className="pointer-events-none absolute end-3 top-1/2 size-4 -translate-y-1/2 text-ink-muted" />
    </div>
  )
})
SelectTrigger.displayName = 'SelectTrigger'

const SelectValue = (_props: { placeholder?: string; children?: React.ReactNode }) => null
SelectValue.displayName = 'SelectValue'

const SelectContent = React.forwardRef<HTMLDivElement, React.ComponentProps<'div'>>(
  (_props, _ref) => null
)
SelectContent.displayName = 'SelectContent'

const SelectItem = React.forwardRef<HTMLOptionElement, React.ComponentProps<'option'>>(
  ({ className, children, ...rest }, ref) => {
    return (
      <option ref={ref} className={cn(className)} {...rest}>
        {children}
      </option>
    )
  }
)
SelectItem.displayName = 'SelectItem'

export { Select, SelectTrigger, SelectValue, SelectContent, SelectItem }
