import { Sparkles } from 'lucide-react'

export function HeroBanner() {
  return (
    <section className="mx-auto max-w-7xl px-4 pt-6 sm:px-6 lg:px-8">
      <div className="relative overflow-hidden rounded-3xl border border-border/60">
        <img
          src="/images/hero-adventure.png"
          alt="Mountain ridges at golden hour"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-background/20" />
        <div className="relative flex flex-col justify-center gap-2 px-6 py-10 sm:px-10 sm:py-16 md:py-20">
          <h1 className="flex items-center gap-3 text-4xl font-extrabold tracking-tight text-foreground text-balance sm:text-6xl">
            Merch
            <Sparkles className="h-6 w-6 text-accent sm:h-9 sm:w-9" />
          </h1>
          <p className="max-w-md text-base text-muted-foreground text-pretty sm:text-lg">
            Wear the adventure. Support the journey.
          </p>
        </div>
      </div>
    </section>
  )
}
