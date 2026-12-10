import React from 'react'
import { CircleAlert, CircleCheck, Info, TriangleAlert } from 'lucide-react'
import { Toaster as SonnerToaster } from 'sonner'

export function Toaster() {
  return (
    <SonnerToaster
      position="top-center"
      closeButton
      duration={4000}
      icons={{
        success: <CircleCheck className="size-4 text-mint" />,
        error: <CircleAlert className="size-4 text-red" />,
        warning: <TriangleAlert className="size-4 text-amber" />,
        info: <Info className="size-4 text-info" />,
      }}
      toastOptions={{
        classNames: {
          toast:
            'glass-regular text-sm !rounded-lg !border !border-[var(--glass-border)] !text-ink',
          title: 'text-ink',
          description: 'text-ink-muted',
        },
        style: {
          maxWidth: 'min(420px, calc(100vw - 1.5rem))',
          backgroundColor: 'var(--glass-fill)',
          boxShadow: 'var(--glass-highlight), var(--glass-shadow)',
        },
      }}
      style={
        {
          '--width': 'min(420px, calc(100vw - 1.5rem))',
          top: 'max(0.75rem, env(safe-area-inset-top))',
        } as React.CSSProperties
      }
    />
  )
}
