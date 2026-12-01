import { CheckCircle2, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useStore } from '../context/storeContext.js'
import { formatPrice, getColorMeta } from '../utils/productHelpers.js'

export default function CartDrawer() {
  const {
    cart,
    cartCount,
    cartSubtotal,
    cartOpen,
    setCartOpen,
    updateCartQuantity,
    removeFromCart,
    clearCart,
  } = useStore()
  const [checkedOut, setCheckedOut] = useState(false)

  if (!cartOpen) return null

  const handleCheckout = () => {
    setCheckedOut(true)
    clearCart()
    setTimeout(() => {
      setCheckedOut(false)
      setCartOpen(false)
    }, 1800)
  }

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div
        onClick={() => setCartOpen(false)}
        className="fixed inset-0 bg-[#191C1F]/50 backdrop-blur-[2px] animate-fade-in"
      />

      {/* Panel */}
      <aside className="relative z-10 w-full max-w-md bg-white h-full shadow-2xl flex flex-col animate-slide-in-right">
        <div className="px-5 py-4 border-b border-[#E4E7E9] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShoppingBag size={20} className="text-[#FA8232]" />
            <h2 className="text-base font-semibold text-[#191C1F]">
              Shopping Cart ({cartCount})
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setCartOpen(false)}
            aria-label="Close cart"
            className="p-1.5 rounded hover:bg-[#F2F4F5] text-[#475156] cursor-pointer"
          >
            <X size={20} />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {checkedOut ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12 animate-scale-in">
              <CheckCircle2 size={52} className="text-[#2DB224] mb-3" />
              <p className="text-lg font-bold text-[#191C1F] mb-1">
                Order Placed!
              </p>
              <p className="text-sm text-[#77878F]">
                Thank you for shopping at Clicon.
              </p>
            </div>
          ) : cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <ShoppingBag size={44} className="text-[#ADB7BC] mb-3" />
              <p className="text-base font-medium text-[#191C1F] mb-1">
                Your cart is empty
              </p>
              <p className="text-xs text-[#77878F] mb-5">
                Add any product to see it here.
              </p>
              <button
                type="button"
                onClick={() => setCartOpen(false)}
                className="bg-[#FA8232] hover:bg-[#e57123] text-white text-xs font-semibold px-5 py-2.5 rounded transition-colors cursor-pointer"
              >
                Continue Shopping
              </button>
            </div>
          ) : (
            cart.map((item) => {
              const colorMeta = getColorMeta(item.color)
              return (
                <div
                  key={`${item.id}-${item.color}`}
                  className="flex gap-3 p-3 rounded-md border border-[#E4E7E9] bg-white animate-fade-in"
                >
                  <Link
                    to={`/product/${item.id}`}
                    onClick={() => setCartOpen(false)}
                    className="w-20 h-20 rounded bg-[#F7F8F9] overflow-hidden shrink-0"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  </Link>

                  <div className="flex-1 min-w-0">
                    <Link
                      to={`/product/${item.id}`}
                      onClick={() => setCartOpen(false)}
                      className="text-sm font-medium text-[#191C1F] hover:text-[#FA8232] line-clamp-1"
                    >
                      {item.name}
                    </Link>
                    <div className="flex items-center gap-1.5 text-xs text-[#77878F] mt-0.5 mb-2">
                      <span
                        className="w-2.5 h-2.5 rounded-full border"
                        style={{
                          backgroundColor: colorMeta.hex,
                          borderColor: colorMeta.border,
                        }}
                      />
                      <span>{colorMeta.label}</span>
                    </div>

                    <div className="flex items-center justify-between gap-2">
                      <div className="inline-flex items-center border border-[#E4E7E9] rounded">
                        <button
                          type="button"
                          onClick={() =>
                            updateCartQuantity(item.id, item.color, -1)
                          }
                          aria-label="Decrease quantity"
                          className="p-1.5 text-[#475156] hover:text-[#191C1F] cursor-pointer"
                        >
                          <Minus size={12} />
                        </button>
                        <span className="px-2 text-xs font-semibold">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            updateCartQuantity(item.id, item.color, 1)
                          }
                          aria-label="Increase quantity"
                          className="p-1.5 text-[#475156] hover:text-[#191C1F] cursor-pointer"
                        >
                          <Plus size={12} />
                        </button>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="text-sm font-semibold text-[#2DA5F3]">
                          {formatPrice(item.price * item.quantity)}
                        </span>
                        <button
                          type="button"
                          onClick={() => removeFromCart(item.id, item.color)}
                          aria-label="Remove item"
                          className="text-[#929FA5] hover:text-[#EE5858] transition-colors cursor-pointer"
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )
            })
          )}
        </div>

        {/* Footer */}
        {cart.length > 0 && !checkedOut && (
          <div className="p-5 border-t border-[#E4E7E9] bg-[#F7F8F9] space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-[#5F6C72]">Subtotal</span>
              <span className="text-lg font-bold text-[#191C1F]">
                {formatPrice(cartSubtotal)}
              </span>
            </div>
            <button
              type="button"
              onClick={handleCheckout}
              className="w-full h-11 bg-[#FA8232] hover:bg-[#e57123] text-white font-semibold text-sm uppercase tracking-wide rounded transition-colors cursor-pointer"
            >
              Checkout Now
            </button>
          </div>
        )}
      </aside>
    </div>
  )
}
