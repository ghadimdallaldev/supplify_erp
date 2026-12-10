import * as React from 'react'
import * as DialogPrimitive from '@radix-ui/react-dialog'
import { cva, type VariantProps } from 'class-variance-authority'
import { X } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { cn } from '../../lib/utils'
import { buttonVariants } from './button'

const Dialog = DialogPrimitive.Root

const DialogTrigger = DialogPrimitive.Trigger

const DialogPortal = DialogPrimitive.Portal

const DialogClose = DialogPrimitive.Close

const DialogOverlay = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Overlay>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Overlay>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Overlay
    ref={ref}
    className={cn(
      'fixed inset-0 z-50 bg-[var(--scrim)] data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:duration-exit data-[state=open]:duration-ui',
      className
    )}
    {...props}
  />
))
DialogOverlay.displayName = DialogPrimitive.Overlay.displayName

const dialogContentVariants = cva(
  [
    'fixed left-[50%] top-[50%] z-50 w-[calc(100vw-var(--dialog-margin-x))] translate-x-[-50%] translate-y-[-50%]',
    'glass-thick dialog-motion max-h-[var(--dialog-max-height)] rounded-xl border text-ink sm:w-full',
  ],
  {
    variants: {
      size: {
        sm: 'max-w-[min(var(--dialog-sm),calc(100vw-2*var(--dialog-margin-x)))]',
        md: 'max-w-[min(var(--dialog-md),calc(100vw-2*var(--dialog-margin-x)))]',
        lg: 'max-w-[min(var(--dialog-lg),calc(100vw-2*var(--dialog-margin-x)))]',
        xl: 'max-w-[min(var(--dialog-xl),calc(100vw-2*var(--dialog-margin-x)))]',
        wide: 'max-w-[min(var(--dialog-wide),calc(100vw-2*var(--dialog-margin-x)))]',
        fullscreen:
          'max-w-[calc(100vw-2*var(--dialog-margin-x))] max-sm:inset-x-3 max-sm:bottom-3 max-sm:top-auto max-sm:w-auto max-sm:max-w-none max-sm:max-h-[92dvh] max-sm:translate-x-0 max-sm:translate-y-0',
      },
      scroll: {
        body: 'grid gap-4 overflow-y-auto p-4 sm:p-6',
        split: 'flex flex-col overflow-hidden p-0',
      },
    },
    defaultVariants: {
      size: 'md',
      scroll: 'body',
    },
  }
)

function treeHasDialogDescription(node: React.ReactNode): boolean {
  for (const child of React.Children.toArray(node)) {
    if (!React.isValidElement(child)) continue
    if (child.type === DialogDescription || child.type === DialogPrimitive.Description) {
      return true
    }
    if (treeHasDialogDescription(child.props.children)) return true
  }
  return false
}

export interface DialogContentProps
  extends React.ComponentPropsWithoutRef<typeof DialogPrimitive.Content>,
    VariantProps<typeof dialogContentVariants> {}

const DialogContent = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Content>,
  DialogContentProps
>(({ className, children, size, scroll, 'aria-describedby': ariaDescribedBy, ...props }, ref) => {
  const { t } = useTranslation('common')
  const hasDescription = treeHasDialogDescription(children)
  const describedByProps =
    hasDescription && ariaDescribedBy === undefined
      ? {}
      : { 'aria-describedby': ariaDescribedBy ?? undefined }

  return (
    <DialogPortal>
      <DialogOverlay />
      <DialogPrimitive.Content
        ref={ref}
        className={cn(dialogContentVariants({ size, scroll }), className)}
        {...props}
        {...describedByProps}
      >
        {children}
        <DialogPrimitive.Close
          className={cn(
            buttonVariants({ variant: 'ghost', size: 'icon' }),
            'absolute end-2 top-2 z-10 text-ink-muted'
          )}
        >
          <X className="size-4" />
          <span className="sr-only">{t('actions.close')}</span>
        </DialogPrimitive.Close>
      </DialogPrimitive.Content>
    </DialogPortal>
  )
})
DialogContent.displayName = DialogPrimitive.Content.displayName

const DialogHeader = ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) => (
  <div className={cn('flex min-w-0 flex-col space-y-1.5 pe-10 text-start', className)} {...props} />
)
DialogHeader.displayName = 'DialogHeader'

const DialogBody = ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) => (
  <div
    className={cn(
      'min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 pb-4 pt-4 sm:px-6 sm:pt-6',
      className
    )}
    {...props}
  />
)
DialogBody.displayName = 'DialogBody'

const DialogFooter = ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) => (
  <div
    className={cn(
      'flex flex-col-reverse gap-2 border-t border-line pt-4 sm:flex-row sm:justify-end sm:border-0 sm:pt-0',
      className
    )}
    {...props}
  />
)
DialogFooter.displayName = 'DialogFooter'

const DialogTitle = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Title>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Title>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Title
    ref={ref}
    className={cn('text-lg font-semibold text-ink', className)}
    {...props}
  />
))
DialogTitle.displayName = DialogPrimitive.Title.displayName

const DialogDescription = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Description>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Description>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Description
    ref={ref}
    className={cn('text-sm text-ink-muted', className)}
    {...props}
  />
))
DialogDescription.displayName = DialogPrimitive.Description.displayName

export {
  Dialog,
  DialogPortal,
  DialogOverlay,
  DialogClose,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogBody,
  DialogFooter,
  DialogTitle,
  DialogDescription,
  dialogContentVariants,
}
