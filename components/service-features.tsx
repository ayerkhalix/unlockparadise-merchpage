import { Headphones, Lock, RotateCcw, Truck } from 'lucide-react'

const services = [
  { icon: Truck, title: 'Fast Shipping', text: 'Nationwide Delivery' },
  { icon: RotateCcw, title: 'Easy Returns', text: '7-day return policy' },
  { icon: Lock, title: 'Secure Checkout', text: '100% Safe & Secure' },
  { icon: Headphones, title: 'Customer Support', text: "We're here to help" },
]

export function ServiceFeatures() {
  return (
    <section className="mx-auto max-w-7xl px-4 pt-6 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 gap-6 rounded-2xl border border-border bg-card p-6 sm:grid-cols-2 lg:grid-cols-4">
        {services.map(({ icon: Icon, title, text }) => (
          <div key={title} className="flex items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-accent">
              <Icon className="h-5 w-5" />
            </span>
            <div>
              <p className="text-sm font-semibold text-foreground">{title}</p>
              <p className="text-xs text-muted-foreground">{text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
