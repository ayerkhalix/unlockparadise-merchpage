'use client'

import { useEffect, useRef } from 'react'
import { X } from 'lucide-react'
import type { SizeGuideRow } from '@/lib/products'

type Props = {
  open: boolean
  rows: SizeGuideRow[]
  onClose: () => void
}

export function SizeGuideModal({ open, rows, onClose }: Props) {
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return
    closeRef.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevOverflow
    }
  }, [open, onClose])

  if (!open) return null

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Size guide"
      onClick={onClose}
      className="fixed inset-0 z-[75] flex items-center justify-center bg-background/90 p-4 backdrop-blur-md animate-in fade-in duration-200"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md overflow-hidden rounded-2xl border border-border bg-card shadow-2xl shadow-black/50 animate-in zoom-in-95 duration-200"
      >
        <div className="flex items-center justify-between border-b border-border px-5 py-4">
          <div>
            <h2 className="text-base font-bold text-foreground">Size Guide</h2>
            <p className="text-xs text-muted-foreground">Measurements in inches</p>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close size guide"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:bg-secondary"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="p-5">
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="text-left text-xs uppercase tracking-wide text-muted-foreground">
                <th className="pb-3 font-semibold">Size</th>
                <th className="pb-3 font-semibold">Chest</th>
                <th className="pb-3 font-semibold">Length</th>
                <th className="pb-3 font-semibold">Shoulder</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.size} className="border-t border-border/60 text-foreground">
                  <td className="py-3 font-semibold text-accent">{row.size}</td>
                  <td className="py-3 tabular-nums">{row.chest}</td>
                  <td className="py-3 tabular-nums">{row.length}</td>
                  <td className="py-3 tabular-nums">{row.shoulder}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
