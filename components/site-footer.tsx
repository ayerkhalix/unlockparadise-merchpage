import { Camera, Play, Send } from 'lucide-react'
import { BrandLogo } from '@/components/brand-logo'

const columns = [
  { title: 'Shop', links: ['New Arrivals', 'Tees', 'Hoodies', 'Accessories'] },
  { title: 'About', links: ['Our Story', 'Sustainability', 'The Journey', 'Journal'] },
  { title: 'Contact', links: ['Help Center', 'Shipping', 'Returns', 'Get in Touch'] },
]

const socials = [
  { icon: Camera, label: 'Instagram' },
  { icon: Send, label: 'Facebook' },
  { icon: Play, label: 'YouTube' },
]

export function SiteFooter() {
  return (
    <footer id="story" className="mt-16 border-t border-border bg-card">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-5">
          <div className="col-span-2">
            <a href="#" className="flex items-center gap-2.5 text-foreground">
              <BrandLogo className="h-8 w-8 text-accent" />
              <span className="text-lg font-bold tracking-tight">Unlock Paradise</span>
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground text-pretty">
              Premium outdoor and adventure merch for those who chase freedom. Wear the
              adventure, support the journey.
            </p>
            <div className="mt-5 flex gap-2">
              {socials.map(({ icon: Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-accent hover:text-accent"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {columns.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h3 className="text-sm font-semibold text-foreground">{col.title}</h3>
              <ul className="mt-4 flex flex-col gap-3">
                {col.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-6 sm:flex-row">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} Unlock Paradise. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-xs text-muted-foreground transition-colors hover:text-foreground">
              Privacy Policy
            </a>
            <a href="#" className="text-xs text-muted-foreground transition-colors hover:text-foreground">
              Terms &amp; Conditions
            </a>
            <span className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground">
              unlockparadise.ph
            </span>
          </div>
        </div>
      </div>
    </footer>
  )
}
