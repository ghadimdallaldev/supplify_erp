import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { ArrowRight, Bell, PackageSearch, Search, ShoppingBag, X } from 'lucide-react'
import {
  useCreateConsumerAddressMutation,
  useDeleteConsumerAddressMutation,
  useGetConsumerAddressesQuery,
  useGetConsumerProfileQuery,
  useGetConsumerPublicOrderQuery,
  useGetConsumerPublicOrdersQuery,
  useGetConsumerReorderPreviewMutation,
  useGetGuestPublicOrderQuery,
  useGetNotificationsQuery,
  useGetPublicSalesSuppliersQuery,
  useUpdateConsumerProfileMutation,
  useUpdateConsumerAddressMutation,
} from '../../services/api'
import { Button } from '../../components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card'
import { Input } from '../../components/ui/input'
import { Skeleton } from '../../components/ui/skeleton'
import { EmptyState } from '../../components/ui/empty-state'
import { ErrorState } from '../../components/ui/error-state'
import { Badge } from '../../components/ui/badge'
import { Label } from '../../components/ui/label'
import { formatCurrency, formatPrice } from '../../utils/format'
import { toast } from 'sonner'
import { writePublicCart } from '../../lib/publicSalesCart'
import { useDebouncedSearch } from '../../hooks/useDebouncedSearch'

function ShopHeading({ title, description }: { title: string; description?: string }) {
  return (
    <header className="mb-5 space-y-1.5">
      <h1 className="text-2xl font-semibold tracking-tight text-[var(--text)] sm:text-4xl">
        {title}
      </h1>
      {description && (
        <p className="max-w-xl text-sm leading-relaxed text-[var(--text-mid)] sm:text-base">
          {description}
        </p>
      )}
    </header>
  )
}

function ShopLoadError({ retry }: { retry: () => void }) {
  const { t } = useTranslation('public')
  return (
    <ErrorState
      title={t('shop.loadError')}
      action={
        <Button onClick={retry} variant="outline">
          {t('shop.retry')}
        </Button>
      }
    />
  )
}

export function ConsumerDiscoverPage() {
  const { t } = useTranslation('public')
  const { search, setSearch, debouncedSearch } = useDebouncedSearch()
  const { data, isLoading, isFetching, isError, refetch } = useGetPublicSalesSuppliersQuery({
    q: debouncedSearch || undefined,
  })
  return (
    <section>
      <ShopHeading title={t('shop.discoverTitle')} description={t('shop.discoverDescription')} />
      <div className="relative max-w-lg">
        <Search
          size={17}
          aria-hidden
          className="pointer-events-none absolute start-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]"
        />
        <Input
          className="min-h-11 rounded-full bg-[var(--surface)] ps-10 pe-11"
          aria-label={t('shop.search')}
          placeholder={t('shop.search')}
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
        {search && (
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setSearch('')}
            aria-label={t('shop.clearSearch')}
            className="absolute end-1 top-1/2 -translate-y-1/2 rounded-full"
          >
            <X size={16} aria-hidden />
          </Button>
        )}
      </div>
      <div aria-busy={isFetching} className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {isLoading &&
          Array.from({ length: 6 }).map((_, index) => <Skeleton key={index} className="h-32" />)}
        {isError && (
          <div className="col-span-full">
            <ShopLoadError retry={() => void refetch()} />
          </div>
        )}
        {!isLoading && !isFetching && !isError && !data?.suppliers.length && (
          <EmptyState
            title={t(debouncedSearch ? 'shop.noSearchResults' : 'shop.noSuppliers')}
            icon={<ShoppingBag size={20} />}
            className="col-span-full"
          />
        )}
        {data?.suppliers.map((supplier) => (
          <Link
            key={supplier.id}
            to={`/supplier/${encodeURIComponent(supplier.slug || supplier.id)}`}
            className="consumer-pressable group flex min-h-32 min-w-0 flex-col items-start justify-between gap-4 rounded-2xl border border-[var(--app-border)] bg-[var(--surface)] p-4 hover:border-[var(--brand-light)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-mid)]"
          >
            <span className="flex min-w-0 items-center gap-3 font-semibold text-[var(--text)]">
              <span
                className="grid size-10 shrink-0 place-items-center rounded-xl bg-[var(--brand-pale)] text-[var(--brand-mid)]"
                aria-hidden
              >
                <ShoppingBag size={19} />
              </span>
              <span className="min-w-0 break-words">{supplier.name}</span>
            </span>
            <span className="flex items-center gap-1.5 text-sm font-medium text-[var(--brand-mid)]">
              {t('shop.shopCatalog')}{' '}
              <ArrowRight size={15} className="rtl:rotate-180" aria-hidden />
            </span>
          </Link>
        ))}
      </div>
    </section>
  )
}

function OrderCard({
  order,
  shop = false,
}: {
  order: {
    id: string
    reference: string
    supplierName?: string
    status: string
    total: number
    currency: string
    fulfillmentMethod: string
  }
  shop?: boolean
}) {
  const { t } = useTranslation('public')
  if (shop) {
    const pickupReady = order.fulfillmentMethod === 'PICKUP' && order.status === 'SHIPPED'
    return (
      <div className="rounded-2xl border border-[var(--app-border)] bg-[var(--surface)] p-4 sm:p-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="break-words font-semibold text-[var(--text)]">{order.reference}</p>
            <p className="mt-1 break-words text-sm text-[var(--text-mid)]">{order.supplierName}</p>
          </div>
          <Badge variant="secondary" className="max-w-full break-words">
            {pickupReady
              ? t('shop.pickupReady')
              : t('shop.status.' + order.status, { defaultValue: order.status.replace(/_/g, ' ') })}
          </Badge>
        </div>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-t border-[var(--app-border)] pt-3 text-sm">
          <span className="text-[var(--text-mid)]">
            {t('shop.method.' + order.fulfillmentMethod, { defaultValue: order.fulfillmentMethod })}
          </span>
          <span className="font-semibold tabular-nums text-[var(--text)]">
            {formatCurrency(order.total, { currency: order.currency })}
          </span>
        </div>
      </div>
    )
  }
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex justify-between gap-3">
          <span>{order.reference}</span>
          <span className="text-sm font-medium">
            {order.status === 'PLACED' ? 'Pending confirmation' : order.status}
          </span>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-2 text-sm">
        <p>{order.supplierName}</p>
        <p>
          {order.fulfillmentMethod === 'PICKUP' && order.status === 'SHIPPED'
            ? 'Ready for pickup'
            : order.fulfillmentMethod}{' '}
          · {formatPrice(order.total)}
        </p>
      </CardContent>
    </Card>
  )
}

export function GuestOrderTrackingPage() {
  const { trackingToken = '' } = useParams()
  const { data, isLoading, isError } = useGetGuestPublicOrderQuery(trackingToken, {
    skip: !trackingToken,
  })
  if (isLoading) return <Skeleton className="h-44" />
  if (isError || !data) return <p>This tracking link is invalid or has been revoked.</p>
  return (
    <section>
      <h1 className="mb-4 text-2xl font-bold">Order tracking</h1>
      <OrderCard order={data} />
      <Button asChild className="mt-4">
        <Link to="/register">Create an account</Link>
      </Button>
    </section>
  )
}

export function GuestOrderReceiptPage() {
  let order = null
  try {
    order = JSON.parse(
      window.sessionStorage.getItem('supplify.public-sales.last-receipt') || 'null'
    )
  } catch {
    order = null
  }
  if (!order) return <p>This receipt is no longer available on this device.</p>
  return (
    <section>
      <h1 className="mb-4 text-2xl font-bold">Order receipt</h1>
      <OrderCard order={order} />
      <p className="mt-3 text-sm text-muted-foreground">
        The order was placed successfully. Because this was an idempotent replay, the secure
        tracking token cannot be reissued.
      </p>
      <Button asChild className="mt-4">
        <Link to="/register">Create an account</Link>
      </Button>
    </section>
  )
}

export function ConsumerOrdersPage() {
  const { t } = useTranslation('public')
  const { data, isLoading, isError, refetch } = useGetConsumerPublicOrdersQuery()
  return (
    <section>
      <ShopHeading title={t('shop.ordersTitle')} />
      {isLoading && <Skeleton aria-busy="true" className="h-44" />}
      {isError && <ShopLoadError retry={() => void refetch()} />}
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        {data?.orders?.map((order) => (
          <Link
            key={order.id}
            to={`/shop/orders/${encodeURIComponent(order.id)}`}
            className="consumer-pressable rounded-2xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-mid)]"
          >
            <OrderCard order={order} shop />
          </Link>
        ))}
      </div>
      {!isLoading && !isError && !data?.orders?.length && (
        <EmptyState
          title={t('shop.noOrders')}
          icon={<PackageSearch size={20} />}
          action={
            <Button asChild>
              <Link to="/shop">{t('shop.nav.discover')}</Link>
            </Button>
          }
        />
      )}
    </section>
  )
}

export function ConsumerOrderDetailPage() {
  const { orderId = '' } = useParams()
  const navigate = useNavigate()
  const { data, isLoading, refetch } = useGetConsumerPublicOrderQuery(orderId, { skip: !orderId })
  const [reorder, reorderState] = useGetConsumerReorderPreviewMutation()
  const { t: tCommon } = useTranslation('common')
  const { t } = useTranslation('public')
  const order = data?.order
  return (
    <section className="mx-auto max-w-3xl">
      <Button variant="ghost" asChild className="mb-4 text-[var(--brand-mid)]">
        <Link to="/shop/orders">
          <ArrowRight size={15} className="rotate-180 rtl:rotate-0" aria-hidden />
          {t('shop.nav.orders')}
        </Link>
      </Button>
      <ShopHeading title={t('shop.orderDetail')} />
      {isLoading && <Skeleton aria-busy="true" className="h-44" />}
      {!isLoading && !order && <ShopLoadError retry={() => void refetch()} />}
      {order && (
        <>
          <OrderCard order={order} shop />
          <section
            aria-label={t('shop.items')}
            className="mt-4 rounded-2xl border border-[var(--app-border)] bg-[var(--surface)] p-4"
          >
            <h2 className="font-semibold">{t('shop.items')}</h2>
            <ul className="divide-y divide-[var(--app-border)]">
              {order.items.map((item) => (
                <li
                  key={item.productId}
                  className="flex items-start justify-between gap-4 py-3 text-sm"
                >
                  <span className="min-w-0 break-words">
                    {item.name} × {item.quantity}
                  </span>
                  <span className="shrink-0 tabular-nums">
                    {formatCurrency(item.lineTotal, { currency: order.currency })}
                  </span>
                </li>
              ))}
            </ul>
          </section>
          <Button
            className="mt-4"
            disabled={reorderState.isLoading}
            onClick={async () => {
              try {
                const result = await reorder(orderId).unwrap()
                const unavailable = result.items.filter((item) => !item.available)
                const available = result.items.filter((item) => item.available && item.product)
                if (available.length && result.supplierLocationId && result.storefrontId) {
                  writePublicCart({
                    supplierLocationId: result.supplierLocationId,
                    lines: available.map((item) => ({
                      product: item.product!,
                      quantity: item.quantity,
                      supplierLocationId: result.supplierLocationId!,
                    })),
                  })
                  toast.info(
                    unavailable.length
                      ? t('shop.reorderPartial', {
                          available: available.length,
                          unavailable: unavailable.length,
                        })
                      : t('shop.reorderSuccess')
                  )
                  navigate(`/supplier/${encodeURIComponent(result.storefrontId)}`)
                } else {
                  toast.info(tCommon('toastMessages.reorderNoItems'))
                }
              } catch {
                toast.error(tCommon('toastMessages.reorderFailed'))
              }
            }}
          >
            {reorderState.isLoading ? t('shop.rebuilding') : t('shop.rebuildCart')}
          </Button>
        </>
      )}
    </section>
  )
}

export function ConsumerAccountPage() {
  const { t } = useTranslation('public')
  const profileQuery = useGetConsumerProfileQuery()
  const addressQuery = useGetConsumerAddressesQuery()
  const [updateProfile, { isLoading: savingProfile }] = useUpdateConsumerProfileMutation()
  const [createAddress, { isLoading: addingAddress }] = useCreateConsumerAddressMutation()
  const [updateAddress] = useUpdateConsumerAddressMutation()
  const [deleteAddress] = useDeleteConsumerAddressMutation()
  const [name, setName] = useState<string>()
  const [phone, setPhone] = useState<string>()
  const [busyAddress, setBusyAddress] = useState<string>()
  const [address, setAddress] = useState({
    label: t('shop.addressHome'),
    recipientName: '',
    phone: '',
    line1: '',
    city: '',
    country: '',
  })
  const addressFields = ['label', 'recipientName', 'phone', 'line1', 'city', 'country'] as const

  const saveProfile = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    try {
      await updateProfile({ name: name || undefined, phone: phone || undefined }).unwrap()
      toast.success(t('shop.profileSaved'))
    } catch {
      toast.error(t('shop.saveError'))
    }
  }
  const addAddress = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    try {
      await createAddress({
        label: address.label,
        recipientName: address.recipientName,
        phone: address.phone,
        address: { line1: address.line1, city: address.city, country: address.country },
      }).unwrap()
      setAddress({
        label: t('shop.addressHome'),
        recipientName: '',
        phone: '',
        line1: '',
        city: '',
        country: '',
      })
      void addressQuery.refetch()
      toast.success(t('shop.addressSaved'))
    } catch {
      toast.error(t('shop.saveError'))
    }
  }
  const changeAddress = async (id: string, action: 'default' | 'delete') => {
    setBusyAddress(id)
    try {
      if (action === 'default') await updateAddress({ id, isDefault: true }).unwrap()
      else await deleteAddress(id).unwrap()
      void addressQuery.refetch()
      toast.success(t(action === 'default' ? 'shop.addressSaved' : 'shop.addressDeleted'))
    } catch {
      toast.error(t('shop.saveError'))
    } finally {
      setBusyAddress(undefined)
    }
  }
  return (
    <section className="mx-auto max-w-4xl space-y-5">
      <ShopHeading title={t('shop.nav.account')} />
      <Card className="rounded-2xl">
        <CardHeader>
          <CardTitle>{t('shop.profile')}</CardTitle>
        </CardHeader>
        <CardContent>
          {profileQuery.isLoading && <Skeleton aria-busy="true" className="h-20" />}
          {profileQuery.isError && <ShopLoadError retry={() => void profileQuery.refetch()} />}
          {!profileQuery.isLoading && !profileQuery.isError && (
            <form onSubmit={saveProfile} className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="shop-profile-name">{t('shop.profileName')}</Label>
                <Input
                  id="shop-profile-name"
                  autoComplete="name"
                  value={name ?? profileQuery.data?.profile?.display_name ?? ''}
                  onChange={(event) => setName(event.target.value)}
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="shop-profile-phone">{t('shop.fields.phone')}</Label>
                <Input
                  id="shop-profile-phone"
                  type="tel"
                  autoComplete="tel"
                  value={phone ?? profileQuery.data?.profile?.phone ?? ''}
                  onChange={(event) => setPhone(event.target.value)}
                />
              </div>
              <div className="sm:col-span-2">
                <Button
                  type="submit"
                  disabled={savingProfile || (name === undefined && phone === undefined)}
                >
                  {t('shop.saveProfile')}
                </Button>
              </div>
            </form>
          )}
        </CardContent>
      </Card>
      <Card className="rounded-2xl">
        <CardHeader>
          <CardTitle>{t('shop.addresses')}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {addressQuery.isLoading && <Skeleton aria-busy="true" className="h-20" />}
          {addressQuery.isError && <ShopLoadError retry={() => void addressQuery.refetch()} />}
          {Boolean(addressQuery.data?.addresses.length) && (
            <ul className="space-y-3">
              {addressQuery.data?.addresses.map((item) => (
                <li
                  key={item.id}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--app-border)] p-3"
                >
                  <div className="min-w-0 break-words">
                    <p className="flex flex-wrap items-center gap-2 font-medium">
                      {item.label || t('shop.fields.line1')}
                      {item.is_default && (
                        <Badge variant="secondary">{t('shop.defaultAddress')}</Badge>
                      )}
                    </p>
                    <p className="mt-1 text-sm text-[var(--text-mid)]">
                      {item.address_json.line1}, {item.address_json.city}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {!item.is_default && (
                      <Button
                        variant="outline"
                        size="sm"
                        disabled={Boolean(busyAddress)}
                        onClick={() => void changeAddress(item.id, 'default')}
                      >
                        {t('shop.makeDefault')}
                      </Button>
                    )}
                    <Button
                      variant="ghost"
                      size="sm"
                      disabled={Boolean(busyAddress)}
                      onClick={() => void changeAddress(item.id, 'delete')}
                    >
                      {t('shop.deleteAddress')}
                    </Button>
                  </div>
                </li>
              ))}
            </ul>
          )}
          <form
            onSubmit={addAddress}
            className="grid gap-4 border-t border-[var(--app-border)] pt-4 sm:grid-cols-2"
          >
            {addressFields.map((field) => (
              <div className="space-y-1.5" key={field}>
                <Label htmlFor={'shop-address-' + field}>{t('shop.fields.' + field)}</Label>
                <Input
                  id={'shop-address-' + field}
                  type={field === 'phone' ? 'tel' : 'text'}
                  value={address[field]}
                  onChange={(event) =>
                    setAddress((previous) => ({ ...previous, [field]: event.target.value }))
                  }
                />
              </div>
            ))}
            <div className="sm:col-span-2">
              <Button type="submit" disabled={addingAddress}>
                {t('shop.addAddress')}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </section>
  )
}

export function ConsumerNotificationsPage() {
  const { t } = useTranslation('public')
  const { data, isLoading, isError, refetch } = useGetNotificationsQuery({ page: 1, limit: 50 })
  const rows = data?.notifications || data?.items || []
  return (
    <section className="mx-auto max-w-3xl">
      <ShopHeading title={t('shop.nav.notifications')} />
      {isLoading && <Skeleton aria-busy="true" className="h-44" />}
      {isError && <ShopLoadError retry={() => void refetch()} />}
      {!isLoading && !isError && !rows.length && (
        <EmptyState title={t('shop.noNotifications')} icon={<Bell size={20} />} />
      )}
      <ul className="space-y-3">
        {rows.map((item: { id: string; title?: string; message?: string }) => (
          <li
            key={item.id}
            className="flex items-start gap-3 rounded-2xl border border-[var(--app-border)] bg-[var(--surface)] p-4"
          >
            <span
              className="grid size-9 shrink-0 place-items-center rounded-xl bg-[var(--brand-pale)] text-[var(--brand-mid)]"
              aria-hidden
            >
              <Bell size={17} />
            </span>
            <div className="min-w-0 break-words">
              <p className="font-medium">{item.title}</p>
              <p className="mt-1 text-sm text-muted-foreground">{item.message}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
