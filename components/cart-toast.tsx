'use client'

import { Check } from 'lucide-react'

type Toast = { id: number; message: string } | null

export function CartToast({ toast }: { toast: Toast }) {
  return (
    <div
      aria-live="polite"
      aria-atomic="true"
      className="pointer-events-none fixed inset-x-0 bottom-6 z-[60] flex justify-center px-4"
    >
      {toast && (
        <div
          key={toast.id}
          className="pointer-events-auto flex items-center gap-3 rounded-full border border-border bg-card/95 px-5 py-3 text-sm font-medium text-card-foreground shadow-2xl shadow-black/40 backdrop-blur animate-in fade-in slide-in-from-bottom-4 duration-300"
        >
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-accent text-accent-foreground">
            <Check className="h-4 w-4" strokeWidth={3} />
          </span>
          {toast.message}
        </div>
      )}
    </div>
  )
}
