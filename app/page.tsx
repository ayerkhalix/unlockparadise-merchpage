import { HeroBanner } from '@/components/hero-banner'
import { ProductGrid } from '@/components/product-grid'
import { BrandFeatures } from '@/components/brand-features'
import { ServiceFeatures } from '@/components/service-features'

export default function Page() {
  return (
    <>
      <HeroBanner />
      <ProductGrid />
      <BrandFeatures />
      <ServiceFeatures />
    </>
  )
}
