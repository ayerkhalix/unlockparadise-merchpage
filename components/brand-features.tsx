import { Leaf, Mountain, ShieldCheck } from 'lucide-react'

const features = [
  {
    icon: Leaf,
    title: 'Premium Quality',
    text: 'Soft, breathable and built to last.',
  },
  {
    icon: Mountain,
    title: 'Adventure Inspired',
    text: 'Designed for those who chase freedom.',
  },
  {
    icon: ShieldCheck,
    title: 'Support the Journey',
    text: 'A portion of every sale helps explore more.',
  },
]

export function BrandFeatures() {
  return (
    <section id="about" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-border bg-border md:grid-cols-3">
        {features.map(({ icon: Icon, title, text }) => (
          <div key={title} className="flex items-start gap-4 bg-card p-6">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-border text-accent">
              <Icon className="h-6 w-6" />
            </span>
            <div>
              <h3 className="font-semibold text-foreground">{title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground text-pretty">
                {text}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
