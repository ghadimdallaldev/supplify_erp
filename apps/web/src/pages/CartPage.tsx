import { useAppDispatch, useAppSelector } from '../hooks/redux'
import {
  useCreateOrderMutation,
  useGetActivePromotionsQuery,
  useGetEntitlementsQuery,
  useGetRestaurantDeliveryLocationsQuery,
  useResolveContractPricesMutation,
} from '../services/api'
import { updateItemResolvedPrice } from '../features/cart/cartSlice'
import { Card, CardContent } from '../components/ui/card'
import { Button } from '../components/ui/button'
import { Badge } from '../components/ui/badge'
import { PageHeader } from '../components/ui/page-header'
import { PageShell } from '../components/ui/page-shell'
import { EmptyState } from '../components/ui/empty-state'
import { Input } from '../components/ui/input'
import { Label } from '../components/ui/label'
import { Textarea } from '../components/ui/textarea'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '../components/ui/dialog'
import { LimitExceededBanner } from '../components/LimitExceededBanner'
import { ShoppingCart, Trash2, Plus, Minus, Save, Calendar, FileText } from 'lucide-react'
import { useCartActions } from '../hooks/useCartActions'
import { useWorkspaceRole } from '../hooks/useWorkspaceRole'
import {
  formatOrderPlaceGateMessage,
  getOrderPlaceGate,
  getDealRedeemGate,
} from '../lib/planLimits'
import { openBrowseUpgrade } from '../lib/openBrowseUpgrade'
import { followRequiredSuppliers } from '../lib/relationshipErrors'
import { FollowRequiredPanel } from '../components/cart/FollowRequiredPanel'
import { toast } from 'sonner'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { formatCurrency } from '../utils/format'
import { currencyTotals, groupCurrency, DEFAULT_CART_CURRENCY } from '../lib/cartCurrency'
import { usePermissions } from '../hooks/usePermissions'
import { useImpersonation } from '../hooks/useImpersonation'
import { RequirePermission } from '../components/RequirePermission'
import { stepCartQuantity, validateCartItems } from '../lib/orderQuantityRules'

export function CartPage() {
  const { t } = useTranslation('cart')
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const dispatch = useAppDispatch()
  const { groups, total, drafts } = useAppSelector((state) => state.cart)
  const { user } = useAppSelector((state) => state.auth)
  const { shouldLoadTenantEntitlements } = useImpersonation()
  const { persona } = useWorkspaceRole()
  const cartTitle = persona.pageCopy?.cart?.title ?? t('page.title')
  const cartDescription = persona.pageCopy?.cart?.description ?? t('page.description')
  const { can } = usePermissions()
  const canPlaceOrders = can('ORDERS_CREATE')
  const { data: dealsData } = useGetActivePromotionsQuery()
  const { data: entitlementsData } = useGetEntitlementsQuery(undefined, {
    skip: !shouldLoadTenantEntitlements,
  })
  const orderGate = useMemo(
    () => getOrderPlaceGate(entitlementsData?.entitlements, groups.length),
    [entitlementsData?.entitlements, groups.length]
  )
  const dealRedeemGate = getDealRedeemGate(entitlementsData?.entitlements)
  const canRedeemDeals = dealRedeemGate.canRedeem
  // Never add different currencies together: one total per currency when suppliers differ.
  const cartCurrencyTotals = useMemo(() => currencyTotals(groups), [groups])
  const isMultiCurrency = cartCurrencyTotals.length > 1
  const cartCurrency = cartCurrencyTotals[0]?.currency ?? DEFAULT_CART_CURRENCY
  const formatMoney = (amount: number, currency: string = cartCurrency) =>
    formatCurrency(amount, { currency })
  const estimatedPromoDiscount =
    canRedeemDeals && !isMultiCurrency
      ? (dealsData?.promotions || []).reduce((max, p) => {
          const val = Number(p.discount_value || 0)
          if (p.type === 'percentage_discount') {
            return Math.max(max, (total * val) / 100)
          }
          if (p.type === 'fixed_discount') {
            return Math.max(max, val)
          }
          return max
        }, 0)
      : 0
  const checkoutTotal = Math.max(0, total - estimatedPromoDiscount)
  const multiCurrencyTotalLabel = cartCurrencyTotals
    .map((entry) => formatMoney(entry.subtotal, entry.currency))
    .join(' + ')
  const subtotalLabel = isMultiCurrency ? multiCurrencyTotalLabel : formatMoney(total)
  const checkoutTotalLabel = isMultiCurrency ? multiCurrencyTotalLabel : formatMoney(checkoutTotal)
  const supplierOrderCount = groups.length
  const placeOrderLabel =
    supplierOrderCount > 1
      ? t('page.placeOrders', { count: supplierOrderCount })
      : t('page.placeOrder')
  const confirmOrderLabel =
    supplierOrderCount > 1
      ? t('page.placeOrders', { count: supplierOrderCount })
      : t('page.confirmOrder')
  const {
    updateQuantity,
    removeItem,
    clearCart,
    saveDraft,
    loadDraft,
    deleteDraft,
    rehydrateCart,
    markSupplierFollowed,
  } = useCartActions()
  const [isPlacingOrder, setIsPlacingOrder] = useState(false)
  // Suppliers checkout refused with FOLLOW_REQUIRED, plus lines already known as not followed.
  const [serverFollowRequired, setServerFollowRequired] = useState<
    Array<{ id: string; name: string | null }>
  >([])
  const followRequired = useMemo(() => {
    const byId = new Map<string, { id: string; name: string | null }>()
    for (const group of groups) {
      if (
        group.items.some((i) => i.product.is_followed === false || i.product.can_order === false)
      ) {
        byId.set(group.supplierId, { id: group.supplierId, name: group.supplierName })
      }
    }
    for (const supplier of serverFollowRequired) {
      const group = groups.find((g) => g.supplierId === supplier.id)
      if (!group) continue
      byId.set(supplier.id, { id: supplier.id, name: supplier.name ?? group.supplierName })
    }
    return [...byId.values()]
  }, [groups, serverFollowRequired])
  const handleSupplierFollowed = (supplierId: string) => {
    markSupplierFollowed(supplierId)
    setServerFollowRequired((prev) => prev.filter((s) => s.id !== supplierId))
  }
  const [createOrder] = useCreateOrderMutation()
  const [resolveContractPrices] = useResolveContractPricesMutation()
  const { data: deliveryLocations } = useGetRestaurantDeliveryLocationsQuery()
  const ownerEmail = user?.email ?? null

  // Draft management
  const [showSaveDraft, setShowSaveDraft] = useState(false)
  const [showLoadDraft, setShowLoadDraft] = useState(false)
  const [draftName, setDraftName] = useState('')

  // Order details
  const [showOrderDetails, setShowOrderDetails] = useState(false)
  const [deliveryDate, setDeliveryDate] = useState('')
  const [deliveryNotes, setDeliveryNotes] = useState('')
  const [selectedBranchId, setSelectedBranchId] = useState('')
  const placementKeyRef = useRef<string | null>(null)
  const [couponCode, setCouponCode] = useState(searchParams.get('coupon') || '')
  const [promotionId, setPromotionId] = useState(searchParams.get('dealId') || '')
  const deliveryBranches = useMemo(
    () => deliveryLocations?.branches ?? [],
    [deliveryLocations?.branches]
  )

  useEffect(() => {
    if (deliveryBranches.length === 1) {
      setSelectedBranchId((current) => current || deliveryBranches[0].id)
    } else if (deliveryBranches.length > 1) {
      setSelectedBranchId((current) =>
        deliveryBranches.some((branch) => branch.id === current) ? current : ''
      )
    } else {
      setSelectedBranchId('')
    }
  }, [deliveryBranches])

  useEffect(() => {
    const c = searchParams.get('coupon')
    if (c) setCouponCode(c)
    const d = searchParams.get('dealId')
    if (d) setPromotionId(d)
    const scheduledAt = searchParams.get('scheduledAt')
    if (scheduledAt) {
      const parsed = new Date(scheduledAt)
      if (!Number.isNaN(parsed.getTime())) {
        const year = parsed.getFullYear()
        const month = String(parsed.getMonth() + 1).padStart(2, '0')
        const day = String(parsed.getDate()).padStart(2, '0')
        setDeliveryDate(`${year}-${month}-${day}`)
      }
    }
  }, [searchParams])

  useEffect(() => {
    rehydrateCart()
  }, [rehydrateCart])

  // Request counter per product so a slow, stale response can't overwrite a newer one
  // (e.g. rapid +/- taps resolve out of order).
  const resolveSeqRef = useRef(0)
  const latestResolveSeqByProduct = useRef(new Map<string, number>())

  const applyResolvedPrices = useCallback(
    async (lineItems: Array<{ productId: string; supplierId: string; quantity: number }>) => {
      if (!lineItems.length) return
      const seq = ++resolveSeqRef.current
      for (const line of lineItems) latestResolveSeqByProduct.current.set(line.productId, seq)
      try {
        const result = await resolveContractPrices({ items: lineItems }).unwrap()
        for (const resolved of result.items) {
          if (resolved?.unitPrice == null) continue
          if (latestResolveSeqByProduct.current.get(resolved.productId) !== seq) continue
          dispatch(
            updateItemResolvedPrice({
              productId: resolved.productId,
              currentPrice: resolved.unitPrice,
              pricingSource: resolved.source,
              catalogPrice: resolved.defaultPrice ?? undefined,
              ownerEmail,
            })
          )
        }
      } catch {
        // Order creation re-resolves server-side; cart preview is best-effort
      }
    },
    [dispatch, ownerEmail, resolveContractPrices]
  )

  // Re-resolve after rehydrate so stale localStorage catalog prices never win over contracts
  const didResolveCartPrices = useRef(false)
  useEffect(() => {
    if (didResolveCartPrices.current) return
    const resolveTargets = groups
      .flatMap((g) => g.items)
      .filter((i) => i.product.supplier_id && !i.quoteResponseItemId)
      .map((i) => ({
        productId: i.productId,
        supplierId: i.product.supplier_id as string,
        quantity: i.quantity,
      }))
    if (!resolveTargets.length) return
    didResolveCartPrices.current = true
    void applyResolvedPrices(resolveTargets)
  }, [applyResolvedPrices, groups])

  const handleUpdateQuantity = async (productId: string, quantity: number) => {
    // A not-followed line can be lowered or removed, not raised; the panel above offers the follow.
    if (!updateQuantity(productId, quantity).ok) return
    if (quantity <= 0) return
    const item = groups.flatMap((g) => g.items).find((i) => i.productId === productId)
    if (!item?.product.supplier_id || item.quoteResponseItemId) return
    await applyResolvedPrices([
      {
        productId,
        supplierId: item.product.supplier_id,
        quantity,
      },
    ])
  }

  const handleRemoveItem = (productId: string) => {
    removeItem(productId)
    toast.success(t('toast.itemRemoved'))
  }

  const handleSaveDraft = () => {
    if (!draftName.trim()) {
      toast.error(t('toast.draftNameRequired'))
      return
    }
    saveDraft(draftName)
    setShowSaveDraft(false)
    setDraftName('')
    toast.success(t('toast.cartSavedDraft'))
  }

  const handleLoadDraft = (draftId: string) => {
    loadDraft(draftId)
    setShowLoadDraft(false)
    toast.success(t('toast.draftLoaded'))
  }

  const handleDeleteDraft = (draftId: string) => {
    deleteDraft(draftId)
    toast.success(t('toast.draftDeleted'))
  }

  const handlePlaceOrder = async () => {
    if (groups.length === 0) {
      toast.error(t('toast.cartEmpty'))
      return
    }

    const ruleErrors = validateCartItems(
      groups.flatMap((group) =>
        group.items.map((item) => ({
          product: {
            ...item.product,
            supplier_minimum_order_amount:
              item.product.supplier_minimum_order_amount ??
              (item.product as { minimumOrderAmount?: number | null }).minimumOrderAmount,
          },
          quantity: item.quantity,
        }))
      )
    )
    if (ruleErrors.length) {
      toast.error(ruleErrors[0])
      return
    }

    if (!orderGate.canPlace) {
      openBrowseUpgrade(dispatch, {
        currentPlan: orderGate.planName,
        upgradeUrl: '/app/settings?tab=subscription',
      })
      return
    }

    // Show order details dialog
    setShowOrderDetails(true)
  }

  const handleConfirmOrder = async () => {
    if (!orderGate.canPlace) {
      openBrowseUpgrade(dispatch, {
        currentPlan: orderGate.planName,
        upgradeUrl: '/app/settings?tab=subscription',
      })
      return
    }
    if (deliveryBranches.length > 1 && !selectedBranchId) {
      toast.error(
        t('toast.deliveryLocationRequired', {
          defaultValue: 'Choose a delivery location before placing the order.',
        })
      )
      return
    }

    setIsPlacingOrder(true)
    try {
      const placementKey =
        placementKeyRef.current ||
        globalThis.crypto?.randomUUID?.() ||
        'web-order-' + Date.now() + '-' + Math.random().toString(36).slice(2)
      placementKeyRef.current = placementKey
      const items = groups.flatMap((group) =>
        group.items.map((item) => ({
          productId: item.productId,
          quantity: item.quantity,
          notes: item.notes,
        }))
      )

      const quoteLocks = groups
        .flatMap((group) => group.items)
        .filter((item) => item.quoteRequestSupplierId && item.quoteResponseItemId)
        .map((item) => ({
          productId: item.productId,
          quoteRequestSupplierId: item.quoteRequestSupplierId!,
          quoteResponseItemId: item.quoteResponseItemId!,
        }))

      await createOrder({
        items,
        quoteLocks: quoteLocks.length ? quoteLocks : undefined,
        deliveryDate: deliveryDate || undefined,
        notes: deliveryNotes || undefined,
        branchId: selectedBranchId || undefined,
        idempotencyKey: placementKey,
        couponCode: canRedeemDeals ? couponCode.trim() || undefined : undefined,
        promotionId: canRedeemDeals ? promotionId || undefined : undefined,
      }).unwrap()

      clearCart()
      setShowOrderDetails(false)
      setDeliveryDate('')
      setDeliveryNotes('')
      setSelectedBranchId('')
      placementKeyRef.current = null
      if (supplierOrderCount > 1) {
        toast.success(t('toast.ordersPlaced', { count: supplierOrderCount }))
        navigate('/app/orders')
      } else {
        toast.success(t('toast.orderPlaced'))
      }
    } catch (error: any) {
      const errorMessage =
        error?.data?.error?.message || error?.message || t('toast.placeOrderFailed')
      const errorName = error?.data?.error?.name

      // The earlier attempt did go through, so this key is spent: without a reset every retry
      // of the edited cart would be refused until the page is reloaded.
      if (errorName === 'IDEMPOTENCY_PAYLOAD_MISMATCH') placementKeyRef.current = null

      if (errorName === 'FOLLOW_REQUIRED') {
        setShowOrderDetails(false)
        setServerFollowRequired(followRequiredSuppliers(error))
        return
      }

      // For limit exceeded errors, show a more helpful message with upgrade suggestion
      if (errorName === 'LIMIT_EXCEEDED') {
        toast.error(errorMessage, {
          duration: 6000,
          icon: '⚠️',
        })
        // Show additional toast with upgrade link
        setTimeout(() => {
          toast.custom(
            (id) => (
              <div className="flex items-center gap-3">
                <span>{t('toast.upgradeHint')}</span>
                <button
                  onClick={() => {
                    toast.dismiss(id)
                    navigate('/app/settings')
                  }}
                  className="px-3 py-1 text-sm font-medium text-white bg-[var(--brand)] rounded-md hover:bg-[var(--brand)]/90 erp-pressable"
                >
                  {t('toast.viewPlans')}
                </button>
              </div>
            ),
            {
              duration: 8000,
            }
          )
        }, 500)
      } else {
        toast.error(errorMessage)
      }
    } finally {
      setIsPlacingOrder(false)
    }
  }

  if (groups.length === 0) {
    return (
      <PageShell data-testid="cart-page">
        <PageHeader title={cartTitle} description={t('page.emptyDescription')} />
        <EmptyState
          title={t('page.emptyTitle')}
          description={t('page.emptyBody')}
          icon={<ShoppingCart className="h-6 w-6" aria-hidden />}
          action={
            <Button asChild>
              <Link to="/app/products">{t('page.browseProducts')}</Link>
            </Button>
          }
        />
      </PageShell>
    )
  }

  return (
    <RequirePermission permission="ORDERS_CREATE" title={t('page.title')}>
      <PageShell className="pb-28 lg:pb-6" data-testid="cart-page">
        <PageHeader
          title={cartTitle}
          description={cartDescription}
          actions={
            <>
              {drafts.length > 0 && (
                <Button variant="outline" onClick={() => setShowLoadDraft(true)}>
                  {t('page.loadDraft')}
                </Button>
              )}
              <Button
                variant="outline"
                onClick={() => setShowSaveDraft(true)}
                disabled={groups.length === 0}
              >
                <Save className="h-4 w-4 mr-2" />
                {t('page.saveDraft')}
              </Button>
              <Button variant="outline" onClick={() => clearCart()}>
                {t('page.clearCart')}
              </Button>
            </>
          }
        />

        {!orderGate.canPlace && orderGate.reason === 'at_limit' && orderGate.limit != null && (
          <LimitExceededBanner
            limitKey="orders_per_day"
            currentUsage={orderGate.current}
            limitValue={orderGate.limit}
            currentPlan={orderGate.planName}
            upgradeUrl="/app/settings?tab=subscription"
            className="border-red-200 bg-red-50 text-red-900 [&_p]:text-red-800"
          />
        )}
        {!orderGate.canPlace && orderGate.reason === 'would_exceed' && (
          <div
            className="rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900"
            role="alert"
          >
            {formatOrderPlaceGateMessage(orderGate)}
          </div>
        )}

        <FollowRequiredPanel suppliers={followRequired} onFollowed={handleSupplierFollowed} />

        <div className="grid min-w-0 grid-cols-1 items-start gap-5 lg:grid-cols-[minmax(0,1fr)_19rem] xl:grid-cols-[minmax(0,1fr)_23rem]">
          <div className="min-w-0 space-y-4">
            {groups.map((group) => (
              <Card key={group.supplierId} className="rounded-xl">
                <CardContent className="space-y-3 pt-4 xl:pt-5">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <h2 className="min-w-0 break-words text-base font-semibold text-[var(--text)]">
                        {group.supplierName}
                      </h2>
                      <Badge variant="secondary" className="shrink-0">
                        {formatMoney(group.subtotal, groupCurrency(group))}
                      </Badge>
                    </div>
                    <p className="mt-0.5 text-sm text-[var(--text-muted)]">
                      {t('page.itemsCount', { count: group.items.length })}
                    </p>
                  </div>
                  {group.items.map((item) => {
                    const thumbUrl = item.product.image_thumb_url ?? item.product.image_url
                    return (
                      <div
                        key={item.productId}
                        className="flex flex-wrap items-center gap-3 border-t border-[var(--app-border)] py-3 first:border-t-0"
                        data-testid={`cart-item-row-${item.productId}`}
                      >
                        <div className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-[var(--app-bg-subtle)] sm:size-14">
                          {thumbUrl ? (
                            <img
                              src={thumbUrl}
                              alt={item.product.name}
                              className="size-full rounded-lg object-cover"
                            />
                          ) : (
                            <ShoppingCart className="h-6 w-6 text-[var(--text-muted)]" />
                          )}
                        </div>

                        <div className="min-w-24 flex-1">
                          <h3 className="break-words text-sm font-semibold">{item.product.name}</h3>
                          <p className="text-sm text-[var(--text-muted)]">
                            {t('page.sku')} {item.product.sku}
                          </p>
                          <p className="text-sm text-[var(--text-muted)]">
                            {formatCurrency(item.product.current_price, {
                              currency: groupCurrency(group),
                            })}{' '}
                            {t('page.perUnit', {
                              unit: item.product.unit || t('page.defaultUnit'),
                            })}
                            {item.quoteResponseItemId && (
                              <Badge variant="secondary" className="ml-2 text-xs">
                                {t('page.quotedPriceLocked')}
                              </Badge>
                            )}
                            {item.product.pricing_source === 'CONTRACT_PRICE' &&
                              !item.quoteResponseItemId && (
                                <Badge variant="secondary" className="ml-2 text-xs">
                                  {t('page.yourPrice')}
                                </Badge>
                              )}
                          </p>
                        </div>

                        <div className="flex w-full flex-wrap items-center justify-between gap-2 sm:ms-auto sm:w-auto sm:justify-end">
                          <div className="flex items-center gap-2">
                            <Button
                              variant="outline"
                              size="sm"
                              aria-label={t('page.decreaseQuantity', { name: item.product.name })}
                              onClick={() =>
                                handleUpdateQuantity(
                                  item.productId,
                                  stepCartQuantity(item.quantity, -1, item.product)
                                )
                              }
                            >
                              <Minus className="h-4 w-4" />
                            </Button>
                            <span className="w-8 text-center tabular-nums">{item.quantity}</span>
                            <Button
                              variant="outline"
                              size="sm"
                              aria-label={t('page.increaseQuantity', { name: item.product.name })}
                              onClick={() =>
                                handleUpdateQuantity(
                                  item.productId,
                                  stepCartQuantity(item.quantity, 1, item.product)
                                )
                              }
                            >
                              <Plus className="h-4 w-4" />
                            </Button>
                          </div>

                          <p className="font-medium tabular-nums sm:text-end">
                            {formatMoney(
                              (typeof item.product.current_price === 'number'
                                ? item.product.current_price
                                : parseFloat(String(item.product.current_price ?? '')) || 0) *
                                item.quantity,
                              groupCurrency(group)
                            )}
                          </p>

                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => {
                              if (item.productId) handleRemoveItem(item.productId)
                            }}
                            aria-label={t('page.removeItem')}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    )
                  })}
                </CardContent>
              </Card>
            ))}
          </div>

          <aside className="min-w-0 space-y-3" aria-labelledby="cart-summary-heading">
            <Card className="rounded-xl">
              <CardContent className="space-y-4 pt-4 xl:pt-5">
                <h2
                  id="cart-summary-heading"
                  className="text-base font-semibold text-[var(--text)]"
                >
                  {supplierOrderCount > 1 ? t('page.checkoutPreview') : t('page.orderSummary')}
                </h2>
                {supplierOrderCount > 1 && (
                  <div
                    className="rounded-lg border border-[var(--app-border)] bg-[var(--brand-ultra)]/40 p-3 space-y-2 text-sm"
                    data-testid="cart-multi-supplier-preview"
                  >
                    <p className="font-medium text-[var(--text)]">
                      {t('page.separateOrders', { count: supplierOrderCount })}
                    </p>
                    <ul className="space-y-1.5">
                      {groups.map((group) => (
                        <li
                          key={group.supplierId}
                          className="flex items-center justify-between gap-2 text-[var(--text-muted)]"
                        >
                          <span className="truncate">{group.supplierName}</span>
                          <span className="shrink-0 tabular-nums">
                            {t('page.groupLine', {
                              amount: formatMoney(group.subtotal, groupCurrency(group)),
                              count: group.items.length,
                            })}
                          </span>
                        </li>
                      ))}
                    </ul>
                    {orderGate.limit != null && (
                      <p className="text-xs text-[var(--text-muted)] pt-1 border-t border-[var(--app-border)]">
                        {t('page.dailyLimitHint', {
                          count: supplierOrderCount,
                          current: orderGate.current,
                          limit: orderGate.limit,
                        })}
                      </p>
                    )}
                  </div>
                )}
                <div className="flex items-center justify-between text-sm">
                  <span className="text-[var(--text-muted)]">{t('page.subtotal')}</span>
                  <span>{subtotalLabel}</span>
                </div>
                {estimatedPromoDiscount > 0 ? (
                  <div className="flex items-center justify-between text-sm text-[var(--mint)]">
                    <span>{t('page.estDealSavings')}</span>
                    <span>-{formatMoney(estimatedPromoDiscount)}</span>
                  </div>
                ) : dealRedeemGate.limit != null ? (
                  <p className="text-xs text-[var(--text-muted)]">
                    {t('page.dealRedemptions', {
                      current: dealRedeemGate.current,
                      limit: dealRedeemGate.limit,
                    })}
                    {!canRedeemDeals && dealRedeemGate.message
                      ? ` — ${dealRedeemGate.message}`
                      : ''}
                  </p>
                ) : null}
                <div className="flex items-center justify-between text-sm">
                  <span className="text-[var(--text-muted)]">{t('page.tax')}</span>
                  <span>{formatMoney(0)}</span>
                </div>
                <div className="border-t pt-4">
                  <div className="flex items-center justify-between font-semibold text-lg">
                    <span>
                      {supplierOrderCount > 1 ? t('page.combinedTotal') : t('page.total')}
                    </span>
                    <span className="text-end tabular-nums">{checkoutTotalLabel}</span>
                  </div>
                </div>
                {estimatedPromoDiscount > 0 ? (
                  <p className="text-xs text-[var(--text-muted)]">{t('page.finalDiscountHint')}</p>
                ) : null}
                {couponCode.trim() ? (
                  <p className="text-xs text-[var(--text-muted)]">{t('page.couponHint')}</p>
                ) : null}
              </CardContent>
            </Card>

            {!canPlaceOrders ? (
              <p className="text-sm text-[var(--text-muted)] text-center">
                {t('page.noPlacePermission')}
              </p>
            ) : null}
            <Button
              onClick={handlePlaceOrder}
              disabled={isPlacingOrder || !orderGate.canPlace || !canPlaceOrders}
              className="hidden w-full lg:flex"
              size="lg"
              data-testid="cart-place-order"
            >
              {isPlacingOrder
                ? t('page.placing')
                : !canPlaceOrders
                  ? t('page.cannotPlaceOrders')
                  : !orderGate.canPlace
                    ? t('page.dailyLimitReached')
                    : placeOrderLabel}
            </Button>
            {!orderGate.canPlace && (
              <Button
                type="button"
                variant="outline"
                className="hidden w-full lg:flex"
                onClick={() =>
                  openBrowseUpgrade(dispatch, {
                    currentPlan: orderGate.planName,
                    upgradeUrl: '/app/settings?tab=subscription',
                  })
                }
              >
                {t('page.upgradeForMore')}
              </Button>
            )}
          </aside>
        </div>

        <div
          className="cart-checkout-bar fixed inset-x-0 bottom-[calc(4rem+env(safe-area-inset-bottom))] z-20 border-t border-[var(--app-border)] bg-[var(--surface)]/95 px-4 py-3 shadow-[0_-4px_12px_rgba(0,0,0,0.06)] backdrop-blur-sm lg:hidden"
          data-testid="cart-mobile-checkout-bar"
        >
          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="text-xs text-[var(--text-muted)]">{t('page.total')}</p>
              <p className="text-lg font-semibold tabular-nums">{checkoutTotalLabel}</p>
            </div>
            {canPlaceOrders ? (
              <Button
                onClick={handlePlaceOrder}
                disabled={isPlacingOrder || !orderGate.canPlace}
                size="lg"
                className="shrink-0"
                data-testid="cart-mobile-place-order"
              >
                {isPlacingOrder
                  ? t('page.placing')
                  : !orderGate.canPlace
                    ? t('page.limitReached')
                    : t('page.checkout')}
              </Button>
            ) : (
              <p className="text-xs text-[var(--text-muted)]">{t('page.viewOnlyAccess')}</p>
            )}
          </div>
        </div>

        {/* Save Draft Dialog */}
        <Dialog open={showSaveDraft} onOpenChange={setShowSaveDraft}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{t('page.saveDraftDialogTitle')}</DialogTitle>
              <DialogDescription>{t('page.saveDraftDialogDescription')}</DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="draft-name">{t('page.draftName')}</Label>
                <Input
                  id="draft-name"
                  placeholder={t('page.draftNamePlaceholder')}
                  value={draftName}
                  onChange={(e) => setDraftName(e.target.value)}
                />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setShowSaveDraft(false)}>
                {t('page.cancel')}
              </Button>
              <Button onClick={handleSaveDraft}>{t('page.saveDraft')}</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* Load Draft Dialog */}
        <Dialog open={showLoadDraft} onOpenChange={setShowLoadDraft}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{t('page.loadDraftDialogTitle')}</DialogTitle>
              <DialogDescription>{t('page.loadDraftDialogDescription')}</DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              {drafts.length === 0 ? (
                <p className="text-sm text-[var(--text-muted)]">{t('page.noSavedDrafts')}</p>
              ) : (
                drafts.map((draft) => (
                  <div
                    key={draft.id}
                    className="flex items-center justify-between border rounded-lg p-4"
                  >
                    <div>
                      <p className="font-medium">{draft.name}</p>
                      <p className="text-sm text-[var(--text-muted)]">
                        {t('page.draftItems', { count: draft.items.length })} •{' '}
                        {new Date(draft.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                    <div className="flex space-x-2">
                      <Button size="sm" onClick={() => handleLoadDraft(draft.id)}>
                        {t('page.load')}
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleDeleteDraft(draft.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))
              )}
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setShowLoadDraft(false)}>
                {t('page.close')}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* Order Details Dialog */}
        <Dialog open={showOrderDetails} onOpenChange={setShowOrderDetails}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>
                {supplierOrderCount > 1 ? t('page.confirmCheckout') : t('page.orderDetails')}
              </DialogTitle>
              <DialogDescription>
                {supplierOrderCount > 1
                  ? t('page.confirmCheckoutDescription', { count: supplierOrderCount })
                  : t('page.orderDetailsDescription')}
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              {supplierOrderCount > 1 && (
                <div
                  className="rounded-lg border border-[var(--app-border)] p-3 space-y-2 text-sm"
                  data-testid="cart-confirm-split-preview"
                >
                  {groups.map((group) => (
                    <div key={group.supplierId} className="flex justify-between gap-2">
                      <span className="font-medium truncate">{group.supplierName}</span>
                      <span className="text-[var(--text-muted)] shrink-0 tabular-nums">
                        {formatMoney(group.subtotal, groupCurrency(group))}
                      </span>
                    </div>
                  ))}
                  <div className="flex justify-between gap-2 pt-2 border-t border-[var(--app-border)] font-semibold">
                    <span>{t('page.combinedTotal')}</span>
                    <span>{checkoutTotalLabel}</span>
                  </div>
                </div>
              )}
              {deliveryBranches.length > 1 && (
                <div className="space-y-2">
                  <Label htmlFor="delivery-location">
                    {t('page.deliveryLocation', { defaultValue: 'Delivery location' })}
                  </Label>
                  <select
                    id="delivery-location"
                    className="w-full rounded-md border border-[var(--app-border)] bg-background px-3 py-2 text-sm"
                    value={selectedBranchId}
                    onChange={(event) => setSelectedBranchId(event.target.value)}
                  >
                    <option value="">
                      {t('page.chooseDeliveryLocation', {
                        defaultValue: 'Choose a delivery location',
                      })}
                    </option>
                    {deliveryBranches.map((branch) => (
                      <option key={branch.id} value={branch.id}>
                        {branch.name}
                        {branch.code ? ' (' + branch.code + ')' : ''}
                      </option>
                    ))}
                  </select>
                  {!selectedBranchId && (
                    <p className="text-xs text-destructive" role="alert">
                      {t('page.deliveryLocationRequired', {
                        defaultValue: 'A delivery location is required.',
                      })}
                    </p>
                  )}
                </div>
              )}
              <div className="space-y-2">
                <Label htmlFor="delivery-date">
                  <Calendar className="h-4 w-4 inline mr-2" />
                  {t('page.preferredDeliveryDate')}
                </Label>
                <Input
                  id="delivery-date"
                  type="date"
                  value={deliveryDate}
                  onChange={(e) => setDeliveryDate(e.target.value)}
                />
                <p className="text-xs text-[var(--text-muted)]">
                  {t('page.deliveryDateHint', {
                    defaultValue:
                      'Suppliers may enforce a last-order cutoff. If you order past their cutoff, delivery rolls to the next eligible day.',
                  })}
                </p>
              </div>
              <div className="space-y-2">
                <Label htmlFor="delivery-notes">
                  <FileText className="h-4 w-4 inline mr-2" />
                  {t('page.orderNotes')}
                </Label>
                <Textarea
                  id="delivery-notes"
                  placeholder={t('page.orderNotesPlaceholder')}
                  rows={4}
                  value={deliveryNotes}
                  onChange={(e) => setDeliveryNotes(e.target.value)}
                />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setShowOrderDetails(false)}>
                {t('page.cancel')}
              </Button>
              <Button onClick={handleConfirmOrder} disabled={isPlacingOrder}>
                {isPlacingOrder ? t('page.placing') : confirmOrderLabel}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </PageShell>
    </RequirePermission>
  )
}
