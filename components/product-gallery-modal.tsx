'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import type { Product } from '@/lib/products'
import { cn } from '@/lib/utils'

type Props = {
  product: Product | null
  /** Index of the image to show first when opening. */
  initialIndex?: number
  onClose: () => void
}

export function ProductGalleryModal({ product, initialIndex = 0, onClose }: Props) {
  const [index, setIndex] = useState(initialIndex)
  const closeRef = useRef<HTMLButtonElement>(null)
  const touchStartX = useRef<number | null>(null)

  const images = product?.images ?? []
  const total = images.length

  const goTo = useCallback(
    (next: number) => {
      if (total === 0) return
      setIndex((next + total) % total)
    },
    [total],
  )

  const prev = useCallback(() => goTo(index - 1), [goTo, index])
  const next = useCallback(() => goTo(index + 1), [goTo, index])

  // Reset to the clicked image whenever a new product opens.
  useEffect(() => {
    if (product) setIndex(initialIndex)
  }, [product, initialIndex])

  // Keyboard navigation + lock background scroll while open.
  useEffect(() => {
    if (!product) return
    closeRef.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      else if (e.key === 'ArrowLeft') prev()
      else if (e.key === 'ArrowRight') next()
    }
    document.addEventListener('keydown', onKey)
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevOverflow
    }
  }, [product, onClose, prev, next])

  if (!product) return null

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${product.name} image gallery`}
      className="fixed inset-0 z-[70] flex flex-col bg-background/90 p-3 backdrop-blur-md animate-in fade-in duration-200 sm:p-6"
      onClick={onClose}
    >
      {/* Top bar */}
      <div
        className="flex items-center justify-between gap-4 pb-3"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-foreground sm:text-base">
            {product.name}
          </p>
          <p className="text-xs text-muted-foreground">
            {index + 1} / {total}
          </p>
        </div>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close gallery"
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-border bg-card text-foreground transition-colors hover:bg-secondary"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Main stage */}
      <div
        className="relative flex min-h-0 flex-1 items-center justify-center"
        onClick={(e) => e.stopPropagation()}
        onTouchStart={(e) => {
          touchStartX.current = e.touches[0].clientX
        }}
        onTouchEnd={(e) => {
          if (touchStartX.current === null) return
          const dx = e.changedTouches[0].clientX - touchStartX.current
          if (dx > 50) prev()
          else if (dx < -50) next()
          touchStartX.current = null
        }}
      >
        <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-2xl border border-border/60 bg-card">
          <img
            key={images[index]}
            src={images[index] || '/placeholder.svg'}
            alt={`${product.name} — view ${index + 1}`}
            className="max-h-full max-w-full object-contain animate-in fade-in duration-200"
          />
        </div>

        {total > 1 && (
          <>
            <button
              type="button"
              onClick={prev}
              aria-label="Previous image"
              className="absolute left-2 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-card/90 text-foreground backdrop-blur transition-colors hover:bg-secondary sm:left-4 sm:h-12 sm:w-12"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next image"
              className="absolute right-2 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-card/90 text-foreground backdrop-blur transition-colors hover:bg-secondary sm:right-4 sm:h-12 sm:w-12"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          </>
        )}
      </div>

      {/* Thumbnails */}
      {total > 1 && (
        <div
          className="flex justify-center gap-2 overflow-x-auto pt-4"
          onClick={(e) => e.stopPropagation()}
        >
          {images.map((src, i) => (
            <button
              key={src}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`View image ${i + 1}`}
              aria-current={i === index}
              className={cn(
                'h-16 w-16 shrink-0 overflow-hidden rounded-xl border-2 bg-card transition-all sm:h-20 sm:w-20',
                i === index
                  ? 'border-accent opacity-100'
                  : 'border-transparent opacity-50 hover:opacity-90',
              )}
            >
              <img
                src={src || '/placeholder.svg'}
                alt=""
                className="h-full w-full object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
