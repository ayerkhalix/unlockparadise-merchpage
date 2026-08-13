import Link from 'next/link'
import { ArrowLeft, Compass } from 'lucide-react'

export function ProductNotFound() {
  return (
    <div className="mx-auto flex max-w-lg flex-col items-center gap-6 px-4 py-24 text-center sm:py-32">
      <span className="flex h-16 w-16 items-center justify-center rounded-2xl border border-border bg-card text-accent">
        <Compass className="h-8 w-8" />
      </span>
      <div className="flex flex-col gap-2">
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Product Not Found
        </h1>
        <p className="text-pretty text-muted-foreground">
          We couldn&apos;t find the product you&apos;re looking for. It may have wandered off the
          trail or the link might be outdated.
        </p>
      </div>
      <Link
        href="/shop"
        className="inline-flex items-center gap-2 rounded-xl bg-accent px-6 py-3 text-sm font-semibold text-accent-foreground transition-all hover:brightness-95 active:scale-[0.99]"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Shop
      </Link>
    </div>
  )
}
