'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { ArrowLeft, Ruler, ShoppingBag, Star, Zap } from 'lucide-react'
import type { Product } from '@/lib/products'
import { hasSizeChoice } from '@/lib/products'
import { useCart } from '@/components/cart-provider'
import { Breadcrumbs } from '@/components/breadcrumbs'
import { ProductGallery } from '@/components/product-gallery'
import { SizeSelector } from '@/components/size-selector'
import { QuantitySelector } from '@/components/quantity-selector'
import { SizeGuideModal } from '@/components/size-guide-modal'
import { ProductAccordion, type AccordionItem } from '@/components/product-accordion'
import { ProductShippingInfo } from '@/components/product-shipping-info'
import { cn } from '@/lib/utils'

const peso = new Intl.NumberFormat('en-PH', {
  style: 'currency',
  currency: 'PHP',
  minimumFractionDigits: 2,
})

const swatchColors: Record<string, string> = {
  Navy: '#1f3a5f',
  Sand: '#e8c99c',
  Natural: '#d9cbb0',
}

export function ProductDetail({ product }: { product: Product }) {
  const router = useRouter()
  const { addItem } = useCart()
  const requiresSize = hasSizeChoice(product)

  const [size, setSize] = useState<string | null>(null)
  const [quantity, setQuantity] = useState(1)
  const [sizeError, setSizeError] = useState(false)
  const [guideOpen, setGuideOpen] = useState(false)

  const canPurchase = product.inStock && (!requiresSize || size !== null)

  const handleAdd = (): boolean => {
    if (!product.inStock) return false
    if (requiresSize && !size) {
      setSizeError(true)
      return false
    }
    setSizeError(false)
    addItem(product, quantity, size)
    return true
  }

  const handleBuyNow = () => {
    if (handleAdd()) router.push('/checkout')
  }

  const accordionItems: AccordionItem[] = [
    {
      title: 'Details',
      content: (
        <ul className="flex flex-col gap-2">
          {product.highlights.map((point) => (
            <li key={point} className="flex items-start gap-2">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
              <span>{point}</span>
            </li>
          ))}
        </ul>
      ),
    },
    {
      title: 'Material & Care',
      content: (
        <dl className="grid grid-cols-1 gap-x-6 gap-y-3 sm:grid-cols-2">
          {[
            ['Material', product.details.material],
            ['Fit', product.details.fit],
            ['Weight', product.details.weight],
            ['Care', product.details.care],
          ].map(([label, value]) => (
            <div key={label} className="flex flex-col">
              <dt className="text-xs uppercase tracking-wide text-muted-foreground/70">{label}</dt>
              <dd className="text-foreground">{value}</dd>
            </div>
          ))}
        </dl>
      ),
    },
    ...(product.sizeGuide
      ? [
          {
            title: 'Size Guide',
            content: (
              <table className="w-full border-collapse">
                <thead>
                  <tr className="text-left text-xs uppercase tracking-wide text-muted-foreground/70">
                    <th className="pb-2 font-semibold">Size</th>
                    <th className="pb-2 font-semibold">Chest</th>
                    <th className="pb-2 font-semibold">Length</th>
                    <th className="pb-2 font-semibold">Shoulder</th>
                  </tr>
                </thead>
                <tbody>
                  {product.sizeGuide.map((row) => (
                    <tr key={row.size} className="border-t border-border/60 text-foreground">
                      <td className="py-2 font-semibold text-accent">{row.size}</td>
                      <td className="py-2 tabular-nums">{row.chest}</td>
                      <td className="py-2 tabular-nums">{row.length}</td>
                      <td className="py-2 tabular-nums">{row.shoulder}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ),
          },
        ]
      : []),
    {
      title: 'Shipping & Returns',
      content: (
        <p className="text-pretty">
          Free nationwide delivery on orders over &#8369;2,000. Orders are dispatched within 1&ndash;2
          business days. Not the right fit? Return unworn items within 7 days for an exchange or
          refund.
        </p>
      ),
    },
  ]

  return (
    <article className="pb-24 lg:pb-0">
      <div className="mx-auto max-w-7xl px-4 pt-6 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Breadcrumbs
            items={[
              { label: 'Home', href: '/' },
              { label: 'Shop', href: '/shop' },
              { label: product.name },
            ]}
          />
          <Link
            href="/shop"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Shop
          </Link>
        </div>
      </div>

      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 py-8 sm:px-6 lg:grid-cols-2 lg:gap-12 lg:px-8">
        {/* Gallery */}
        <div className="lg:sticky lg:top-24 lg:self-start">
          <ProductGallery product={product} />
        </div>

        {/* Information */}
        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-3">
            {product.badge && (
              <span className="w-fit rounded-full bg-accent px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-accent-foreground">
                {product.badge}
              </span>
            )}
            <h1 className="text-3xl font-bold leading-tight tracking-tight text-balance text-foreground sm:text-4xl">
              {product.name}
            </h1>

            <div className="flex items-center gap-2">
              <div className="flex items-center gap-0.5" aria-hidden="true">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={cn(
                      'h-4 w-4',
                      i < Math.round(product.rating.value)
                        ? 'fill-accent text-accent'
                        : 'text-border',
                    )}
                  />
                ))}
              </div>
              <span className="text-sm text-muted-foreground">
                {product.rating.value.toFixed(1)} ({product.rating.count} reviews)
              </span>
            </div>

            <p className="text-pretty leading-relaxed text-muted-foreground">
              {product.shortDescription}
            </p>
          </div>

          <p className="text-3xl font-bold text-accent">{peso.format(product.price)}</p>

          {/* Color / variant */}
          <div className="flex flex-col gap-2">
            <span className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              Color
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-pressed="true"
                className="flex items-center gap-2 rounded-full border border-accent bg-accent/10 py-1.5 pl-1.5 pr-3 text-sm font-medium text-foreground"
              >
                <span
                  className="h-6 w-6 rounded-full border border-border"
                  style={{ backgroundColor: swatchColors[product.color] ?? '#8ba0b4' }}
                />
                {product.color}
              </button>
            </div>
          </div>

          {/* Size */}
          {requiresSize && (
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  Size
                </span>
                {product.sizeGuide && (
                  <button
                    type="button"
                    onClick={() => setGuideOpen(true)}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-accent transition-opacity hover:opacity-80"
                  >
                    <Ruler className="h-3.5 w-3.5" />
                    Size Guide
                  </button>
                )}
              </div>
              <SizeSelector
                sizes={product.sizes}
                selected={size}
                onSelect={(s) => {
                  setSize(s)
                  setSizeError(false)
                }}
                invalid={sizeError}
              />
              {sizeError && (
                <p className="text-sm font-medium text-destructive">Please select a size</p>
              )}
            </div>
          )}

          {/* Quantity */}
          <div className="flex flex-col gap-2">
            <span className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              Quantity
            </span>
            <QuantitySelector value={quantity} onChange={setQuantity} />
          </div>

          {/* Purchase actions */}
          <div className="flex flex-col gap-3">
            <button
              type="button"
              onClick={handleAdd}
              disabled={!product.inStock}
              className={cn(
                'flex w-full items-center justify-center gap-2 rounded-xl px-4 py-4 text-sm font-semibold transition-all',
                product.inStock
                  ? 'bg-accent text-accent-foreground hover:brightness-95 active:scale-[0.99]'
                  : 'cursor-not-allowed border border-border bg-transparent text-muted-foreground',
              )}
            >
              <ShoppingBag className="h-4 w-4" />
              {product.inStock ? 'Add to Cart' : 'Out of Stock'}
            </button>

            {product.inStock && (
              <button
                type="button"
                onClick={handleBuyNow}
                disabled={!canPurchase}
                className={cn(
                  'flex w-full items-center justify-center gap-2 rounded-xl border px-4 py-4 text-sm font-semibold transition-all',
                  canPurchase
                    ? 'border-border bg-transparent text-foreground hover:bg-secondary active:scale-[0.99]'
                    : 'cursor-not-allowed border-border/60 bg-transparent text-muted-foreground',
                )}
              >
                <Zap className="h-4 w-4" />
                Buy Now
              </button>
            )}
          </div>

          <ProductShippingInfo />
        </div>
      </div>

      {/* About + specifications */}
      <div className="mx-auto max-w-7xl px-4 pb-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-12">
          <section className="flex flex-col gap-3">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              About the product
            </span>
            <h2 className="text-2xl font-bold tracking-tight text-foreground">
              Made for the journey
            </h2>
            <p className="text-pretty leading-relaxed text-muted-foreground">{product.about}</p>
          </section>

          <div className="flex flex-col gap-3">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              Specifications
            </span>
            <ProductAccordion items={accordionItems} />
          </div>
        </div>
      </div>

      {/* Mobile sticky purchase bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border/60 bg-background/90 px-4 py-3 backdrop-blur-xl lg:hidden">
        <div className="flex items-center gap-4">
          <div className="flex flex-col">
            <span className="text-[11px] uppercase tracking-wide text-muted-foreground">Price</span>
            <span className="text-lg font-bold text-accent">{peso.format(product.price)}</span>
          </div>
          <button
            type="button"
            onClick={handleAdd}
            disabled={!product.inStock}
            className={cn(
              'flex flex-1 items-center justify-center gap-2 rounded-xl px-4 py-3.5 text-sm font-semibold transition-all',
              product.inStock
                ? 'bg-accent text-accent-foreground active:scale-[0.99]'
                : 'cursor-not-allowed border border-border bg-transparent text-muted-foreground',
            )}
          >
            <ShoppingBag className="h-4 w-4" />
            {product.inStock ? 'Add to Cart' : 'Out of Stock'}
          </button>
        </div>
      </div>

      {product.sizeGuide && (
        <SizeGuideModal
          open={guideOpen}
          rows={product.sizeGuide}
          onClose={() => setGuideOpen(false)}
        />
      )}
    </article>
  )
}
