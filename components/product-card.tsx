'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Expand, Heart } from 'lucide-react'
import type { Product } from '@/lib/products'
import { hasSizeChoice } from '@/lib/products'
import { cn } from '@/lib/utils'

const peso = new Intl.NumberFormat('en-PH', {
  style: 'currency',
  currency: 'PHP',
  minimumFractionDigits: 2,
})

type Props = {
  product: Product
  /** Opens the quick image lightbox without navigating. */
  onOpenGallery: (product: Product) => void
}

export function ProductCard({ product, onOpenGallery }: Props) {
  const [favorite, setFavorite] = useState(false)
  const href = `/shop/${product.slug}`
  const showSizes = hasSizeChoice(product)

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:border-muted-foreground/40 hover:shadow-2xl hover:shadow-black/40">
      <div className="relative">
        {/* Navigational image → product detail page */}
        <Link
          href={href}
          aria-label={`View ${product.name} product page`}
          className="relative block aspect-square w-full overflow-hidden bg-secondary"
        >
          <img
            src={product.displayImage || '/placeholder.svg'}
            alt={product.name}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
          <div className="absolute inset-0 flex items-end justify-center bg-gradient-to-t from-background/70 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100">
            <span className="mb-4 rounded-full border border-border bg-card/90 px-4 py-2 text-xs font-semibold text-foreground backdrop-blur">
              View product
            </span>
          </div>
        </Link>

        {product.badge && (
          <span className="pointer-events-none absolute left-3 top-3 rounded-full bg-accent px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-accent-foreground">
            {product.badge}
          </span>
        )}

        {/* Quick gallery — inspects images, never navigates */}
        <button
          type="button"
          onClick={() => onOpenGallery(product)}
          aria-label={`Quick view ${product.name} images`}
          className="absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center rounded-full border border-border bg-card/80 text-foreground opacity-0 backdrop-blur transition-all hover:bg-card focus-visible:opacity-100 group-hover:opacity-100"
        >
          <Expand className="h-4 w-4" />
        </button>

        <button
          type="button"
          aria-pressed={favorite}
          aria-label={favorite ? 'Remove from favorites' : 'Add to favorites'}
          onClick={() => setFavorite((v) => !v)}
          className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full border border-border bg-card/80 text-foreground backdrop-blur transition-colors hover:bg-card"
        >
          <Heart
            className={cn('h-4 w-4 transition-colors', favorite && 'fill-accent text-accent')}
          />
        </button>
      </div>

      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="flex flex-col gap-1.5">
          <h3 className="text-lg font-bold leading-tight text-balance">
            <Link
              href={href}
              className="text-foreground outline-none transition-colors hover:text-accent focus-visible:text-accent"
            >
              {product.name}
            </Link>
          </h3>
          <p className="text-sm text-muted-foreground">
            {product.color} <span className="px-1 text-border">•</span> {product.descriptor}
          </p>
          <p className="pt-1 text-xl font-bold text-accent">{peso.format(product.price)}</p>
        </div>

        {showSizes && (
          <div className="mt-auto flex flex-wrap gap-1.5 pt-1" aria-label="Available sizes">
            {product.sizes.map((size) => (
              <span
                key={size}
                className="rounded-md border border-border px-2 py-1 text-xs font-medium text-muted-foreground"
              >
                {size}
              </span>
            ))}
          </div>
        )}
      </div>
    </article>
  )
}
