import { useCallback, useMemo, useState } from 'react'
import { StoreContext } from './storeContext.js'

export function StoreProvider({ children }) {
  const [cart, setCart] = useState([])
  const [wishlist, setWishlist] = useState([])
  const [cartOpen, setCartOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [toast, setToast] = useState(null)

  const showToast = useCallback((message) => {
    const id = Date.now()
    setToast({ id, message })
    setTimeout(() => {
      setToast((current) => (current?.id === id ? null : current))
    }, 2600)
  }, [])

  const addToCart = useCallback(
    (product, options = {}) => {
      const quantity = options.quantity ?? 1
      const color = options.color ?? product.color?.[0] ?? 'black'

      setCart((prev) => {
        const existingIndex = prev.findIndex(
          (item) => item.id === product.id && item.color === color,
        )
        if (existingIndex !== -1) {
          return prev.map((item, idx) =>
            idx === existingIndex
              ? { ...item, quantity: item.quantity + quantity }
              : item,
          )
        }
        return [
          ...prev,
          {
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.img[0],
            color,
            quantity,
          },
        ]
      })
      showToast(`"${product.name}" added to cart`)
    },
    [showToast],
  )

  const updateCartQuantity = useCallback((id, color, delta) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id && item.color === color
            ? { ...item, quantity: item.quantity + delta }
            : item,
        )
        .filter((item) => item.quantity > 0),
    )
  }, [])

  const removeFromCart = useCallback((id, color) => {
    setCart((prev) =>
      prev.filter((item) => !(item.id === id && item.color === color)),
    )
  }, [])

  const clearCart = useCallback(() => {
    setCart([])
  }, [])

  const toggleWishlist = useCallback(
    (product) => {
      setWishlist((prev) => {
        const exists = prev.includes(product.id)
        if (exists) {
          showToast(`Removed from wishlist`)
          return prev.filter((itemId) => itemId !== product.id)
        }
        showToast(`"${product.name}" saved to wishlist`)
        return [...prev, product.id]
      })
    },
    [showToast],
  )

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart],
  )

  const cartSubtotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [cart],
  )

  const value = useMemo(
    () => ({
      cart,
      cartCount,
      cartSubtotal,
      cartOpen,
      setCartOpen,
      addToCart,
      updateCartQuantity,
      removeFromCart,
      clearCart,
      wishlist,
      toggleWishlist,
      searchQuery,
      setSearchQuery,
      toast,
    }),
    [
      cart,
      cartCount,
      cartSubtotal,
      cartOpen,
      addToCart,
      updateCartQuantity,
      removeFromCart,
      clearCart,
      wishlist,
      toggleWishlist,
      searchQuery,
      toast,
    ],
  )

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}
