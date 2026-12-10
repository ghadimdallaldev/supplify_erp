import { ShoppingCart } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Button } from '../ui/button'
import { formatPrice } from '../../utils/format'
import { ensureNamespace } from '../../i18n'
import { useEffect } from 'react'

type FloatingCartBarProps = {
  cartCount: number
  cartTotal: number
  onOpenCart: () => void
  onCheckout: () => void
  checkoutDisabled?: boolean
}

export function FloatingCartBar({
  cartCount,
  cartTotal,
  onOpenCart,
  onCheckout,
  checkoutDisabled = false,
}: FloatingCartBarProps) {
  const { t } = useTranslation('consumer')

  useEffect(() => {
    void ensureNamespace('consumer')
  }, [])

  if (!cartCount) return null

  return (
    <div className="consumer-cart-bar glass-regular fixed inset-x-0 bottom-[calc(56px+env(safe-area-inset-bottom))] z-30 border-t p-3">
      <div className="mx-auto flex max-w-content items-center justify-between gap-3">
        <button
          type="button"
          className="consumer-pressable min-w-0 flex-1 rounded-lg px-1 py-0.5 text-start"
          onClick={onOpenCart}
        >
          <p className="font-mono text-base font-semibold text-ink">{formatPrice(cartTotal)}</p>
          <p className="text-sm text-ink-muted">{t('cartBar.itemCount', { count: cartCount })}</p>
        </button>
        <Button
          onClick={onCheckout}
          disabled={checkoutDisabled}
          className="consumer-pressable shrink-0 bg-[var(--brand-solid)] hover:bg-[var(--brand-solid-hover)]"
        >
          <ShoppingCart className="me-2 h-4 w-4" />
          {t('cartBar.checkout')}
        </Button>
      </div>
    </div>
  )
}

export default FloatingCartBar
