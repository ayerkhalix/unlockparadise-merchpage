'use client'

import { useState } from 'react'
import type { Product } from '@/lib/products'
import { ProductCard } from '@/components/product-card'
import { ProductGalleryModal } from '@/components/product-gallery-modal'

export function RelatedProducts({ products }: { products: Product[] }) {
  const [active, setActive] = useState<Product | null>(null)

  if (products.length === 0) return null

  return (
    <section className="border-t border-border/60">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="mb-8 flex flex-col gap-1">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
            More to explore
          </span>
          <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            You Might Also Like
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} onOpenGallery={setActive} />
          ))}
        </div>
      </div>

      <ProductGalleryModal product={active} onClose={() => setActive(null)} />
    </section>
  )
}
