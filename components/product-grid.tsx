'use client'

import { useMemo, useState } from 'react'
import type { Product } from '@/lib/products'
import { products } from '@/lib/products'
import { ProductCard } from '@/components/product-card'
import { ProductGalleryModal } from '@/components/product-gallery-modal'
import { cn } from '@/lib/utils'

export function ProductGrid() {
  const [active, setActive] = useState<Product | null>(null)
  const [selectedCategory, setSelectedCategory] = useState('All')

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(products.map((product) => product.category)))],
    [],
  )

  const visibleProducts = useMemo(
    () =>
      selectedCategory === 'All'
        ? products
        : products.filter((product) => product.category === selectedCategory),
    [selectedCategory],
  )

  return (
    <section id="shop" className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="mb-8 flex flex-col gap-5">
        <div className="flex flex-col gap-1">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
            The Collection
          </span>
          <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            Shop the Merch
          </h2>
        </div>

        <div className="flex flex-wrap gap-2" aria-label="Filter products by category">
          {categories.map((category) => {
            const selected = selectedCategory === category
            const count =
              category === 'All'
                ? products.length
                : products.filter((product) => product.category === category).length

            return (
              <button
                key={category}
                type="button"
                aria-pressed={selected}
                onClick={() => setSelectedCategory(category)}
                className={cn(
                  'inline-flex h-10 items-center gap-2 rounded-full border px-4 text-sm font-semibold transition-colors',
                  selected
                    ? 'border-accent bg-accent text-accent-foreground'
                    : 'border-border bg-transparent text-muted-foreground hover:bg-secondary hover:text-foreground',
                )}
              >
                <span>{category}</span>
                <span
                  className={cn(
                    'rounded-full px-1.5 py-0.5 text-[11px] tabular-nums',
                    selected ? 'bg-background/15' : 'bg-secondary text-muted-foreground',
                  )}
                >
                  {count}
                </span>
              </button>
            )
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {visibleProducts.map((product) => (
          <ProductCard key={product.id} product={product} onOpenGallery={setActive} />
        ))}
      </div>

      {/* One reusable gallery for every product */}
      <ProductGalleryModal product={active} onClose={() => setActive(null)} />
    </section>
  )
}
