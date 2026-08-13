import type { Metadata } from 'next'
import { CartPageContent } from '@/components/cart-page-content'

export const metadata: Metadata = {
  title: 'Cart — Unlock Paradise',
  description: 'Review your Unlock Paradise cart before checkout.',
}

export default function CartPage() {
  return <CartPageContent />
}
