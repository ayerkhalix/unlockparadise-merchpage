import { Lock, RotateCcw, Truck } from 'lucide-react'

const items = [
  { icon: Truck, title: 'Fast Shipping', text: 'Nationwide delivery' },
  { icon: RotateCcw, title: 'Easy Returns', text: '7-day return policy' },
  { icon: Lock, title: 'Secure Checkout', text: '100% safe & secure' },
]

export function ProductShippingInfo() {
  return (
    <div className="grid grid-cols-1 gap-3 rounded-2xl border border-border bg-card p-4 sm:grid-cols-3">
      {items.map(({ icon: Icon, title, text }) => (
        <div key={title} className="flex items-center gap-3">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border text-accent">
            <Icon className="h-4 w-4" />
          </span>
          <div className="min-w-0">
            <p className="text-sm font-semibold text-foreground">{title}</p>
            <p className="text-xs text-muted-foreground">{text}</p>
          </div>
        </div>
      ))}
    </div>
  )
}
