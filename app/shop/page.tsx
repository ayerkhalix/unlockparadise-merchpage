import type { Metadata } from 'next'
import { Breadcrumbs } from '@/components/breadcrumbs'
import { ProductGrid } from '@/components/product-grid'

export const metadata: Metadata = {
  title: 'Shop the Merch — Unlock Paradise',
  description:
    'Browse premium outdoor & adventure merch from Unlock Paradise. Tees, hoodies, headwear and more.',
}

export default function ShopPage() {
  return (
    <>
      <div className="mx-auto max-w-7xl px-4 pt-6 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Shop' }]} />
      </div>
      <ProductGrid />
    </>
  )
}
