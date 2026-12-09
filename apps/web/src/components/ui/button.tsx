import * as React from 'react'
import { Slot } from '@radix-ui/react-slot'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '../../lib/utils'

const buttonVariants = cva(
  'inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-[background-color,border-color,color,opacity,transform] duration-ui ease-out active:scale-[0.98] active:duration-press focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-surface disabled:pointer-events-none disabled:opacity-50 aria-disabled:opacity-50 aria-busy:cursor-progress motion-reduce:transition-none motion-reduce:active:scale-100',
  {
    variants: {
      variant: {
        default:
          'border border-transparent bg-brand-solid text-on-brand [@media(hover:hover)_and_(pointer:fine)]:hover:bg-brand-solid-hover',
        destructive:
          'border border-transparent bg-red-solid text-on-brand [@media(hover:hover)_and_(pointer:fine)]:hover:bg-red-solid/90',
        outline:
          'border border-control bg-surface text-ink-mid [@media(hover:hover)_and_(pointer:fine)]:hover:bg-surface-mid',
        secondary:
          'border border-line bg-subtle text-ink-mid [@media(hover:hover)_and_(pointer:fine)]:hover:bg-surface-mid',
        ghost: 'text-ink [@media(hover:hover)_and_(pointer:fine)]:hover:bg-surface-mid',
        link: 'text-brand underline-offset-4 [@media(hover:hover)_and_(pointer:fine)]:hover:underline',
      },
      size: {
        default: 'h-10 px-4 py-2',
        sm: 'h-10 px-3 sm:h-9',
        lg: 'h-11 px-6',
        touch: 'h-11 min-h-11 px-4 py-2.5 text-base sm:h-10 sm:min-h-0 sm:text-sm',
        icon: 'size-11 min-h-11 min-w-11 sm:size-10 sm:min-h-10 sm:min-w-10',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button'
    return (
      <Comp className={cn(buttonVariants({ variant, size }), className)} ref={ref} {...props} />
    )
  }
)
Button.displayName = 'Button'

export { Button, buttonVariants }
