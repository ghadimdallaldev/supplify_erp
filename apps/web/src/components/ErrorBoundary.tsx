import { Component, type ErrorInfo, type ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { CircleAlert } from 'lucide-react'
import { Button } from './ui/button'

type Props = {
  children: ReactNode
  fallback?: ReactNode
}

type State = {
  hasError: boolean
}

function DefaultErrorFallback() {
  const { t } = useTranslation('common')

  return (
    <div
      className="mx-auto flex min-h-[40vh] w-full max-w-content items-center justify-center p-4 sm:p-8"
      role="alert"
    >
      <section className="w-full max-w-md rounded-lg border border-line bg-surface p-5 shadow-xs sm:p-6">
        <CircleAlert className="mb-3 size-5 text-red" />
        <h2 className="text-lg font-semibold text-ink">{t('error.title')}</h2>
        <p className="mt-1 text-sm text-ink-muted">{t('error.description')}</p>
        <Button type="button" className="mt-4" onClick={() => window.location.reload()}>
          {t('actions.reload')}
        </Button>
      </section>
    </div>
  )
}

export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false }

  static getDerivedStateFromError(): State {
    return { hasError: true }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('UI error boundary caught:', error, info.componentStack)
  }

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) return this.props.fallback
      return <DefaultErrorFallback />
    }
    return this.props.children
  }
}
