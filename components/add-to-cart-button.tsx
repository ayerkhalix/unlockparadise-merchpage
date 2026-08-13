'use client'

import { ShoppingBag } from 'lucide-react'
import { cn } from '@/lib/utils'

type Props = {
  disabled?: boolean
  onClick: () => void
}

export function AddToCartButton({ disabled, onClick }: Props) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={cn(
        'flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3.5 text-sm font-semibold transition-all',
        disabled
          ? 'cursor-not-allowed border border-border bg-transparent text-muted-foreground'
          : 'bg-accent text-accent-foreground hover:brightness-95 active:scale-[0.99]',
      )}
    >
      <ShoppingBag className="h-4 w-4" />
      {disabled ? 'Select a size' : 'Add to Cart'}
    </button>
  )
}
