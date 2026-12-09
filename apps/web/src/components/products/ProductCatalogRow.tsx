import { memo } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Package, TrendingUp, Heart, Eye } from 'lucide-react'
import { Button } from '../ui/button'
import { Badge } from '../ui/badge'
import { formatNumber } from '../../utils/format'
import { ContractPriceDisplay } from '../ContractPriceDisplay'
import { AddToOrderingListButton } from '../ordering/AddToOrderingListButton'
import { FollowAndAddButton } from '../marketplace/FollowAndAddButton'
import { CardActionGrid, cardActionBtnClass } from '../ui/card-layout'
import { responsiveDataListClasses } from '../ui/responsive-data-list'
import { restaurantStock } from '../../lib/restaurantStock'
import { cn } from '../../lib/utils'
import { localizedName } from '../../lib/categoryLabel'
import { ProductCategoryFixer } from './ProductCategoryFixer'

type ProductCatalogRowProps = {
  product: any
  isSupplier: boolean
  showFavorite: boolean
  onAddToCart: (product: any) => void
  onToggleFavorite?: (product: any) => void
  onAdjustStock: (product: any) => void
  canAdjustStock?: boolean
  layout: 'card' | 'table'
  isLastRow?: boolean
  cellClassName?: string
}

function ProductThumb({ product, size }: { product: any; size: 'sm' | 'md' }) {
  const thumbUrl = product.image_thumb_url ?? product.image_url
  const boxClass =
    size === 'sm'
      ? 'flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded border border-[var(--app-border)] bg-[var(--bg)]'
      : 'flex h-12 w-12 flex-shrink-0 items-center justify-center overflow-hidden rounded border border-[var(--app-border)] bg-[var(--bg)]'

  return (
    <div className={boxClass}>
      {thumbUrl ? (
        <img
          src={thumbUrl}
          alt={product.name}
          loading="lazy"
          decoding="async"
          width={size === 'sm' ? 56 : 48}
          height={size === 'sm' ? 56 : 48}
          className="h-full w-full object-cover"
        />
      ) : (
        <Package className="h-6 w-6 text-ink-muted" />
      )}
    </div>
  )
}

function FavoriteButton({
  product,
  showFavorite,
  onToggleFavorite,
}: {
  product: any
  showFavorite: boolean
  onToggleFavorite?: (product: any) => void
}) {
  const { t } = useTranslation('products')
  if (!showFavorite) return null
  return (
    <Button
      type="button"
      size="sm"
      variant="ghost"
      className="h-8 w-8 shrink-0 p-0"
      aria-label={
        product.is_favorited ? t('catalog.removeFromFavorites') : t('catalog.addToFavorites')
      }
      onClick={() => onToggleFavorite?.(product)}
      data-testid={`product-favorite-${product.id}`}
    >
      <Heart
        className={cn('h-4 w-4', product.is_favorited && 'fill-[var(--red)] text-[var(--red)]')}
        aria-hidden
      />
    </Button>
  )
}

function TagBadges({ product }: { product: any }) {
  if (!product.tags || !Array.isArray(product.tags) || product.tags.length === 0) {
    return null
  }
  return (
    <>
      {product.tags.slice(0, 3).map((tag: string, idx: number) => (
        <Badge key={idx} variant="outline" className="text-xs">
          {tag}
        </Badge>
      ))}
      {product.tags.length > 3 && (
        <Badge variant="outline" className="text-xs">
          +{product.tags.length - 3}
        </Badge>
      )}
    </>
  )
}

function CategoryBadges({
  product,
  layout,
  isSupplier,
}: {
  product: any
  layout: 'card' | 'table'
  isSupplier: boolean
}) {
  const { t, i18n } = useTranslation('products')
  const categoryLabel =
    localizedName(
      { name: product.category_name || product.category, name_ar: product.category_name_ar },
      i18n.language
    ) || t('catalog.notAvailable')
  // Suppliers see which products still need a real category.
  const reviewBadge =
    isSupplier && product.category_needs_review ? <ProductCategoryFixer product={product} /> : null
  if (layout === 'card') {
    return (
      <div className="mt-2 flex flex-wrap gap-1">
        <Badge variant="secondary">{categoryLabel}</Badge>
        {reviewBadge}
        {!isSupplier && product.supplier_name ? (
          <Badge variant="outline">{product.supplier_name}</Badge>
        ) : null}
        <TagBadges product={product} />
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-1">
      <Badge variant="secondary">{categoryLabel}</Badge>
      {reviewBadge}
      <div className={cn('mt-1 flex flex-wrap gap-1', responsiveDataListClasses.tagsInCell)}>
        <TagBadges product={product} />
      </div>
    </div>
  )
}

function PriceCell({ product, layout }: { product: any; layout: 'card' | 'table' }) {
  const { t } = useTranslation('products')
  if (product.current_price) {
    return (
      <ContractPriceDisplay
        compact
        currentPrice={product.current_price}
        catalogPrice={product.catalog_price}
        pricingSource={product.pricing_source}
        currency={product.currency}
        unit={product.unit}
      />
    )
  }
  if (layout === 'card') {
    return <span className="text-ink-muted">{t('catalog.notAvailable')}</span>
  }
  return <p className="text-sm text-ink-muted">{t('catalog.notAvailable')}</p>
}

function StockLabel({ product, layout }: { product: any; layout: 'card' | 'table' }) {
  const { t } = useTranslation('products')
  const { qty, inStock } = restaurantStock(product)
  const text =
    qty !== null
      ? `${formatNumber(qty, { maximumFractionDigits: 2 })} ${product.unit || t('catalog.units')}`
      : inStock
        ? t('catalog.inStock')
        : t('catalog.outOfStock')
  if (layout === 'card') {
    return (
      <span className={`font-medium ${inStock ? 'text-[var(--mint)]' : 'text-[var(--red)]'}`}>
        {text}
      </span>
    )
  }
  return (
    <p className={`text-sm font-medium ${inStock ? 'text-[var(--mint)]' : 'text-[var(--red)]'}`}>
      {text}
    </p>
  )
}

function ProductActions({
  product,
  isSupplier,
  layout,
  onAddToCart,
  onAdjustStock,
  canAdjustStock = false,
}: Pick<
  ProductCatalogRowProps,
  'product' | 'isSupplier' | 'layout' | 'onAddToCart' | 'onAdjustStock' | 'canAdjustStock'
>) {
  const { t } = useTranslation('products')
  const compactTable = layout === 'table'

  if (layout === 'card') {
    return (
      <CardActionGrid columns={isSupplier ? 2 : 3}>
        {!isSupplier && (
          <>
            <FollowAndAddButton
              size="sm"
              className={cardActionBtnClass()}
              product={product}
              onAdd={onAddToCart}
              label={t('catalog.addToCart')}
              outOfStock={restaurantStock(product).inStock !== true}
              data-testid={`product-add-to-cart-${product.id}`}
            />
            {product.supplier_id ? (
              <div className="[&_button]:h-auto [&_button]:min-h-9 [&_button]:w-full [&_button]:justify-center [&_button]:whitespace-normal [&_button]:px-2 [&_button]:py-2 [&_button]:text-xs [&_button]:leading-snug">
                <AddToOrderingListButton
                  productId={product.id}
                  supplierId={product.supplier_id}
                  productName={product.name}
                  defaultUnit={product.unit}
                />
              </div>
            ) : null}
          </>
        )}
        {canAdjustStock && (
          <Button
            size="sm"
            variant="outline"
            className={cardActionBtnClass()}
            onClick={() => onAdjustStock(product)}
          >
            <TrendingUp className="me-1 h-4 w-4 shrink-0" />
            {t('catalog.adjustStock')}
          </Button>
        )}
        <Button variant="outline" size="sm" className={cardActionBtnClass()} asChild>
          <Link to={`/app/products/${product.id}`}>{t('catalog.view')}</Link>
        </Button>
      </CardActionGrid>
    )
  }

  return (
    <div className="flex items-center gap-1.5 xl:gap-2">
      {!isSupplier && (
        <>
          <FollowAndAddButton
            size="sm"
            className={cn(compactTable && 'h-8 w-8 px-0 xl:h-9 xl:w-auto xl:px-3')}
            product={product}
            onAdd={onAddToCart}
            label={t('catalog.addToCart')}
            outOfStock={restaurantStock(product).inStock !== true}
            data-testid={`product-add-to-cart-${product.id}`}
            iconClassName={cn('h-4 w-4', responsiveDataListClasses.actionIconGap)}
            labelClassName={responsiveDataListClasses.actionLabel}
          />
          {product.supplier_id && (
            <div className="hidden xl:block">
              <AddToOrderingListButton
                productId={product.id}
                supplierId={product.supplier_id}
                productName={product.name}
                defaultUnit={product.unit}
              />
            </div>
          )}
        </>
      )}
      {canAdjustStock && (
        <Button
          size="sm"
          variant="outline"
          className={cn(compactTable && 'h-8 w-8 px-0 xl:h-9 xl:w-auto xl:px-3')}
          onClick={() => onAdjustStock(product)}
          aria-label={t('catalog.adjustStock')}
          title={t('catalog.adjustStock')}
        >
          <TrendingUp className={cn('h-4 w-4', responsiveDataListClasses.actionIconGap)} />
          <span className={responsiveDataListClasses.actionLabel}>{t('catalog.adjustStock')}</span>
        </Button>
      )}
      <Button
        variant="outline"
        size="sm"
        className={cn(compactTable && 'h-8 w-8 px-0 xl:h-9 xl:w-auto xl:px-3')}
        asChild
      >
        <Link
          to={`/app/products/${product.id}`}
          aria-label={t('catalog.view')}
          title={t('catalog.view')}
        >
          <Eye className={cn('h-4 w-4', responsiveDataListClasses.actionIconGap)} />
          <span className={responsiveDataListClasses.actionLabel}>{t('catalog.view')}</span>
        </Link>
      </Button>
    </div>
  )
}

function ProductCatalogRowInner({
  product,
  isSupplier,
  showFavorite,
  onAddToCart,
  onToggleFavorite,
  onAdjustStock,
  canAdjustStock = false,
  layout,
  isLastRow = false,
  cellClassName = 'px-4 py-4',
}: ProductCatalogRowProps) {
  const { t } = useTranslation('products')
  if (layout === 'card') {
    return (
      <div className="space-y-3 p-4" data-testid={`product-card-${product.id}`}>
        <div className="flex items-start gap-3">
          <ProductThumb product={product} size="sm" />
          <div className="min-w-0 flex-1">
            <div className="flex items-start gap-1">
              <p className="min-w-0 font-medium text-ink [overflow-wrap:anywhere]">
                {product.name}
              </p>
              <FavoriteButton
                product={product}
                showFavorite={showFavorite}
                onToggleFavorite={onToggleFavorite}
              />
            </div>
            <p className="break-words font-mono text-xs text-ink-muted">{product.sku}</p>
            <CategoryBadges product={product} layout="card" isSupplier={isSupplier} />
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
          <PriceCell product={product} layout="card" />
          <StockLabel product={product} layout="card" />
        </div>
        <ProductActions
          product={product}
          isSupplier={isSupplier}
          layout="card"
          onAddToCart={onAddToCart}
          onAdjustStock={onAdjustStock}
          canAdjustStock={canAdjustStock}
        />
      </div>
    )
  }

  return (
    <tr
      className="transition-colors duration-ui hover:bg-surface-mid"
      data-testid={`product-row-${product.id}`}
    >
      <td className={cn(cellClassName, isLastRow && 'border-b-0')}>
        <div className="flex items-center gap-3">
          <ProductThumb product={product} size="md" />
          <div className="min-w-0">
            <div className="flex items-center gap-1">
              <p className="min-w-0 max-w-72 truncate font-medium text-ink" title={product.name}>
                {product.name}
              </p>
              <FavoriteButton
                product={product}
                showFavorite={showFavorite}
                onToggleFavorite={onToggleFavorite}
              />
            </div>
            <p className="truncate font-mono text-xs text-ink-muted" title={product.sku}>
              {product.sku}
            </p>
          </div>
        </div>
      </td>
      <td className={cn(cellClassName, isLastRow && 'border-b-0')}>
        <CategoryBadges product={product} layout="table" isSupplier={isSupplier} />
      </td>
      <td
        className={cn(
          cellClassName,
          isLastRow && 'border-b-0',
          responsiveDataListClasses.columnTertiary
        )}
      >
        <p className="text-sm text-ink-muted">
          {product.supplier_name || t('catalog.notAvailable')}
        </p>
      </td>
      <td className={cn(cellClassName, isLastRow && 'border-b-0')}>
        <PriceCell product={product} layout="table" />
      </td>
      <td className={cn(cellClassName, isLastRow && 'border-b-0')}>
        <StockLabel product={product} layout="table" />
      </td>
      <td className={cn(cellClassName, isLastRow && 'border-b-0')}>
        <ProductActions
          product={product}
          isSupplier={isSupplier}
          layout="table"
          onAddToCart={onAddToCart}
          onAdjustStock={onAdjustStock}
          canAdjustStock={canAdjustStock}
        />
      </td>
    </tr>
  )
}

export const ProductCatalogRow = memo(ProductCatalogRowInner)
