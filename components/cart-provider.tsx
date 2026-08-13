'use client'

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react'
import { CartToast } from '@/components/cart-toast'
import type { Product } from '@/lib/products'

type Toast = { id: number; message: string }

export type CartItem = {
  id: string
  productId: number
  slug: string
  name: string
  price: number
  category: string
  color: string
  size: string | null
  image: string
  quantity: number
}

type CartContextValue = {
  items: CartItem[]
  count: number
  subtotal: number
  addItem: (product: Product, quantity?: number, size?: string | null) => void
  updateQuantity: (id: string, quantity: number) => void
  removeItem: (id: string) => void
  clearCart: () => void
}

const CartContext = createContext<CartContextValue | null>(null)
const storageKey = 'unlock-paradise-cart'

function getCartItemId(product: Product, size?: string | null) {
  return `${product.id}:${size ?? 'one-size'}`
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([])
  const [loaded, setLoaded] = useState(false)
  const [toast, setToast] = useState<Toast | null>(null)
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(storageKey)
      if (stored) setItems(JSON.parse(stored) as CartItem[])
    } catch {
      setItems([])
    } finally {
      setLoaded(true)
    }
  }, [])

  useEffect(() => {
    if (!loaded) return
    window.localStorage.setItem(storageKey, JSON.stringify(items))
  }, [items, loaded])

  const addItem = useCallback((product: Product, quantity = 1, size: string | null = null) => {
    const qty = Math.max(1, Math.floor(quantity))
    const itemId = getCartItemId(product, size)
    setItems((current) => {
      const existing = current.find((item) => item.id === itemId)
      if (existing) {
        return current.map((item) =>
          item.id === itemId ? { ...item, quantity: item.quantity + qty } : item,
        )
      }

      return [
        ...current,
        {
          id: itemId,
          productId: product.id,
          slug: product.slug,
          name: product.name,
          price: product.price,
          category: product.category,
          color: product.color,
          size,
          image: product.displayImage,
          quantity: qty,
        },
      ]
    })
    const id = Date.now()
    setToast({ id, message: `${product.name} added to your cart` })
    if (timeoutRef.current) clearTimeout(timeoutRef.current)
    timeoutRef.current = setTimeout(() => setToast(null), 2600)
  }, [])

  const updateQuantity = useCallback((id: string, quantity: number) => {
    const qty = Math.max(1, Math.floor(quantity))
    setItems((current) =>
      current.map((item) => (item.id === id ? { ...item, quantity: qty } : item)),
    )
  }, [])

  const removeItem = useCallback((id: string) => {
    setItems((current) => current.filter((item) => item.id !== id))
  }, [])

  const clearCart = useCallback(() => setItems([]), [])

  const count = useMemo(
    () => items.reduce((total, item) => total + item.quantity, 0),
    [items],
  )

  const subtotal = useMemo(
    () => items.reduce((total, item) => total + item.price * item.quantity, 0),
    [items],
  )

  const value = useMemo(
    () => ({ items, count, subtotal, addItem, updateQuantity, removeItem, clearCart }),
    [items, count, subtotal, addItem, updateQuantity, removeItem, clearCart],
  )

  return (
    <CartContext.Provider value={value}>
      {children}
      <CartToast toast={toast} />
    </CartContext.Provider>
  )
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within a CartProvider')
  return ctx
}
