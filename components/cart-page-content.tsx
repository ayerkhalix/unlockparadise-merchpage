'use client'

import Link from 'next/link'
import { ArrowLeft, CreditCard, ShoppingBag, Trash2 } from 'lucide-react'
import { Breadcrumbs } from '@/components/breadcrumbs'
import { QuantitySelector } from '@/components/quantity-selector'
import { useCart } from '@/components/cart-provider'

const peso = new Intl.NumberFormat('en-PH', {
  style: 'currency',
  currency: 'PHP',
  minimumFractionDigits: 2,
})

export function CartPageContent() {
  const { items, count, subtotal, updateQuantity, removeItem, clearCart } = useCart()
  const shipping = subtotal === 0 || subtotal >= 2000 ? 0 : 150
  const total = subtotal + shipping

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <Breadcrumbs
        items={[{ label: 'Home', href: '/' }, { label: 'Shop', href: '/shop' }, { label: 'Cart' }]}
      />

      <div className="mt-8 flex flex-col gap-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex flex-col gap-2">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              Your Cart
            </span>
            <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Shopping Bag
            </h1>
            <p className="text-muted-foreground">
              {count > 0
                ? `${count} item${count === 1 ? '' : 's'} ready for checkout`
                : 'Your cart is ready when you are.'}
            </p>
          </div>

          {items.length > 0 && (
            <button
              type="button"
              onClick={clearCart}
              className="inline-flex w-fit items-center gap-2 rounded-xl border border-border px-4 py-2.5 text-sm font-semibold text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
            >
              <Trash2 className="h-4 w-4" />
              Clear cart
            </button>
          )}
        </div>

        {items.length === 0 ? (
          <div className="flex flex-col items-center gap-6 rounded-2xl border border-border bg-card px-6 py-16 text-center">
            <span className="flex h-16 w-16 items-center justify-center rounded-2xl border border-border text-accent">
              <ShoppingBag className="h-8 w-8" />
            </span>
            <div className="flex max-w-md flex-col gap-2">
              <h2 className="text-2xl font-bold tracking-tight text-foreground">
                Your bag is empty
              </h2>
              <p className="text-pretty text-muted-foreground">
                Add tees, hoodies, caps, or bags from the shop and they will show up here.
              </p>
            </div>
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 rounded-xl bg-accent px-6 py-3 text-sm font-semibold text-accent-foreground transition-all hover:brightness-95 active:scale-[0.99]"
            >
              <ArrowLeft className="h-4 w-4" />
              Continue Shopping
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_24rem]">
            <section className="flex flex-col gap-4" aria-label="Cart items">
              {items.map((item) => (
                <article
                  key={item.id}
                  className="grid grid-cols-[6.5rem_minmax(0,1fr)] gap-4 rounded-2xl border border-border bg-card p-4 sm:grid-cols-[8rem_minmax(0,1fr)_auto] sm:gap-5"
                >
                  <Link
                    href={`/shop/${item.slug}`}
                    className="aspect-square overflow-hidden rounded-xl bg-secondary"
                    aria-label={`View ${item.name}`}
                  >
                    <img
                      src={item.image || '/placeholder.svg'}
                      alt={item.name}
                      className="h-full w-full object-cover transition-transform hover:scale-105"
                    />
                  </Link>

                  <div className="flex min-w-0 flex-col gap-3">
                    <div className="flex flex-col gap-1">
                      <Link
                        href={`/shop/${item.slug}`}
                        className="text-lg font-bold leading-tight text-foreground transition-colors hover:text-accent"
                      >
                        {item.name}
                      </Link>
                      <p className="text-sm text-muted-foreground">
                        {item.category} <span className="px-1 text-border">•</span> {item.color}
                        {item.size && (
                          <>
                            <span className="px-1 text-border">•</span> Size {item.size}
                          </>
                        )}
                      </p>
                      <p className="text-base font-bold text-accent">{peso.format(item.price)}</p>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      <QuantitySelector
                        value={item.quantity}
                        onChange={(quantity) => updateQuantity(item.id, quantity)}
                      />
                      <button
                        type="button"
                        onClick={() => removeItem(item.id)}
                        className="inline-flex h-11 items-center gap-2 rounded-xl border border-border px-3 text-sm font-semibold text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
                      >
                        <Trash2 className="h-4 w-4" />
                        Remove
                      </button>
                    </div>
                  </div>

                  <div className="col-span-2 flex items-center justify-between border-t border-border/60 pt-4 sm:col-span-1 sm:flex-col sm:items-end sm:justify-start sm:border-t-0 sm:pt-0">
                    <span className="text-sm text-muted-foreground sm:hidden">Line total</span>
                    <p className="text-lg font-bold text-foreground">
                      {peso.format(item.price * item.quantity)}
                    </p>
                  </div>
                </article>
              ))}
            </section>

            <aside className="h-fit rounded-2xl border border-border bg-card p-5 lg:sticky lg:top-24">
              <div className="flex flex-col gap-5">
                <div className="flex flex-col gap-1">
                  <h2 className="text-xl font-bold tracking-tight text-foreground">
                    Order Summary
                  </h2>
                  <p className="text-sm text-muted-foreground">
                    Free nationwide delivery on orders over &#8369;2,000.
                  </p>
                </div>

                <dl className="flex flex-col gap-3 text-sm">
                  <div className="flex items-center justify-between gap-4">
                    <dt className="text-muted-foreground">Subtotal</dt>
                    <dd className="font-semibold text-foreground">{peso.format(subtotal)}</dd>
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <dt className="text-muted-foreground">Shipping</dt>
                    <dd className="font-semibold text-foreground">
                      {shipping === 0 ? 'Free' : peso.format(shipping)}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-4 border-t border-border pt-4 text-base">
                    <dt className="font-bold text-foreground">Total</dt>
                    <dd className="font-bold text-accent">{peso.format(total)}</dd>
                  </div>
                </dl>

                <Link
                  href="/checkout"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-accent px-5 py-3.5 text-sm font-semibold text-accent-foreground transition-all hover:brightness-95 active:scale-[0.99]"
                >
                  <CreditCard className="h-4 w-4" />
                  Checkout
                </Link>

                <Link
                  href="/shop"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-border px-5 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-secondary"
                >
                  <ArrowLeft className="h-4 w-4" />
                  Continue Shopping
                </Link>
              </div>
            </aside>
          </div>
        )}
      </div>
    </div>
  )
}
