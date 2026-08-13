'use client'

import Link from 'next/link'
import { ArrowLeft, Lock, ShoppingBag } from 'lucide-react'
import { useCart } from '@/components/cart-provider'
import { Breadcrumbs } from '@/components/breadcrumbs'

export default function CheckoutPage() {
  const { count } = useCart()

  return (
    <div className="mx-auto max-w-2xl px-4 py-8 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Shop', href: '/shop' }, { label: 'Checkout' }]} />

      <div className="mt-8 flex flex-col items-center gap-6 rounded-2xl border border-border bg-card px-6 py-14 text-center">
        <span className="flex h-16 w-16 items-center justify-center rounded-2xl border border-border text-accent">
          <Lock className="h-8 w-8" />
        </span>
        <div className="flex flex-col gap-2">
          <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            Secure Checkout
          </h1>
          <p className="text-pretty text-muted-foreground">
            {count > 0
              ? `You have ${count} item${count === 1 ? '' : 's'} ready to go. Our secure checkout experience is coming soon.`
              : 'Your cart is empty. Add something from the shop to get started.'}
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm text-muted-foreground">
          <ShoppingBag className="h-4 w-4 text-accent" />
          {count} item{count === 1 ? '' : 's'} in cart
        </div>

        <Link
          href="/shop"
          className="inline-flex items-center gap-2 rounded-xl bg-accent px-6 py-3 text-sm font-semibold text-accent-foreground transition-all hover:brightness-95 active:scale-[0.99]"
        >
          <ArrowLeft className="h-4 w-4" />
          Continue Shopping
        </Link>
      </div>
    </div>
  )
}
