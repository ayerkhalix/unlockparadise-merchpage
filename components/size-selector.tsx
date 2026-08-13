'use client'

import { cn } from '@/lib/utils'

type Props = {
  sizes: string[]
  selected: string | null
  onSelect: (size: string) => void
  /** When true, draws attention to the selector (e.g. after a failed add-to-cart). */
  invalid?: boolean
}

export function SizeSelector({ sizes, selected, onSelect, invalid }: Props) {
  return (
    <div
      className={cn(
        'flex flex-wrap gap-2 rounded-xl transition-all',
        invalid && 'p-2 ring-2 ring-destructive ring-offset-2 ring-offset-background',
      )}
      role="group"
      aria-label="Select a size"
    >
      {sizes.map((size) => {
        const active = selected === size
        return (
          <button
            key={size}
            type="button"
            aria-pressed={active}
            onClick={() => onSelect(size)}
            className={cn(
              'min-w-11 rounded-lg border px-3 py-2 text-sm font-medium transition-colors',
              active
                ? 'border-accent bg-accent text-accent-foreground'
                : 'border-border bg-transparent text-foreground hover:border-muted-foreground',
            )}
          >
            {size}
          </button>
        )
      })}
    </div>
  )
}
