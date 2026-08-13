import type { Metadata } from 'next'
import { getProductBySlug, getRelatedProducts, products } from '@/lib/products'
import { ProductDetail } from '@/components/product-detail'
import { RelatedProducts } from '@/components/related-products'
import { ProductNotFound } from '@/components/product-not-found'

type Params = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }))
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params
  const product = getProductBySlug(slug)
  if (!product) return { title: 'Product Not Found — Unlock Paradise' }
  return {
    title: `${product.name} — Unlock Paradise`,
    description: product.shortDescription,
  }
}

export default async function ProductPage({ params }: Params) {
  const { slug } = await params
  const product = getProductBySlug(slug)

  if (!product) return <ProductNotFound />

  const related = getRelatedProducts(product)

  return (
    <>
      <ProductDetail product={product} />
      <RelatedProducts products={related} />
    </>
  )
}
