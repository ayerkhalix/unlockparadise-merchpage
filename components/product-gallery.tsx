'use client'

import { useRef, useState } from 'react'
import { Expand } from 'lucide-react'
import type { Product } from '@/lib/products'
import { ProductGalleryModal } from '@/components/product-gallery-modal'
import { cn } from '@/lib/utils'

export function ProductGallery({ product }: { product: Product }) {
  const [index, setIndex] = useState(0)
  const [loaded, setLoaded] = useState(false)
  const [open, setOpen] = useState(false)
  const touchStartX = useRef<number | null>(null)

  const images = product.images
  const total = images.length

  const select = (i: number) => {
    setLoaded(false)
    setIndex(i)
  }

  return (
    <div className="flex flex-col-reverse gap-3 sm:flex-row sm:gap-4">
      {total > 1 && (
        <div
          className="flex gap-3 overflow-x-auto sm:flex-col sm:overflow-visible"
          aria-label="Product image thumbnails"
        >
          {images.map((src, i) => (
            <button
              key={src}
              type="button"
              onClick={() => select(i)}
              aria-label={`View image ${i + 1}`}
              aria-current={i === index}
              className={cn(
                'h-16 w-16 shrink-0 overflow-hidden rounded-xl border-2 bg-secondary transition-all sm:h-20 sm:w-20',
                i === index
                  ? 'border-accent opacity-100'
                  : 'border-transparent opacity-60 hover:opacity-100',
              )}
            >
              <img src={src || '/placeholder.svg'} alt="" className="h-full w-full object-cover" />
            </button>
          ))}
        </div>
      )}

      <div className="relative flex-1">
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open fullscreen gallery"
          className="group relative block aspect-square w-full overflow-hidden rounded-2xl border border-border bg-card"
          onTouchStart={(e) => {
            touchStartX.current = e.touches[0].clientX
          }}
          onTouchEnd={(e) => {
            if (touchStartX.current === null) return
            const dx = e.changedTouches[0].clientX - touchStartX.current
            if (dx > 50) select((index - 1 + total) % total)
            else if (dx < -50) select((index + 1) % total)
            touchStartX.current = null
          }}
        >
          {!loaded && <div className="absolute inset-0 animate-pulse bg-secondary" />}
          <img
            key={images[index]}
            src={images[index] || '/placeholder.svg'}
            alt={`${product.name} — view ${index + 1}`}
            onLoad={() => setLoaded(true)}
            className={cn(
              'h-full w-full object-contain p-6 transition-opacity duration-300',
              loaded ? 'opacity-100' : 'opacity-0',
            )}
          />
          <span className="absolute bottom-4 right-4 flex items-center gap-2 rounded-full border border-border bg-card/80 px-3 py-2 text-xs font-semibold text-foreground opacity-0 backdrop-blur transition-opacity group-hover:opacity-100">
            <Expand className="h-3.5 w-3.5" />
            Expand
          </span>
        </button>
      </div>

      <ProductGalleryModal
        product={open ? product : null}
        initialIndex={index}
        onClose={() => setOpen(false)}
      />
    </div>
  )
}
