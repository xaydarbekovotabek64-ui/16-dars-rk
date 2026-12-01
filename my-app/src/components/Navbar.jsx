import { Heart, Search, ShoppingCart, X } from 'lucide-react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useStore } from '../context/storeContext.js'

export default function Navbar() {
  const { cartCount, setCartOpen, wishlist, searchQuery, setSearchQuery } =
    useStore()
  const navigate = useNavigate()
  const location = useLocation()

  const handleSearchChange = (e) => {
    const value = e.target.value
    setSearchQuery(value)
    if (location.pathname !== '/') {
      navigate('/')
    }
  }

  return (
    <header className="sticky top-0 z-40 shadow-sm">
      {/* Top welcome bar */}
      <div className="bg-[#1B6392] border-b border-white/15 text-white/90 text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-10 flex items-center justify-between">
          <p className="truncate">
            Welcome to <span className="font-semibold text-white">Clicon</span>{' '}
            online eCommerce store.
          </p>
          <div className="hidden sm:flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 bg-[#EFD33D] text-[#191C1F] font-semibold px-2 py-0.5 rounded text-[11px]">
              HOT DEALS
            </span>
            <span className="text-white/80">
              Free shipping on orders over $100
            </span>
          </div>
        </div>
      </div>

      {/* Main header */}
      <div className="bg-[#1B6392] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-4">
          {/* Brand */}
          <Link
            to="/"
            onClick={() => setSearchQuery('')}
            className="flex items-center gap-2.5 group shrink-0"
          >
            <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-sm transition-transform duration-300 group-hover:scale-105">
              <div className="w-5 h-5 rounded-full border-[5px] border-[#FA8232]" />
            </div>
            <span className="text-2xl font-bold tracking-tight text-white">
              CLICON
            </span>
          </Link>

          {/* Search bar */}
          <div className="order-3 sm:order-2 w-full sm:flex-1 sm:max-w-xl relative">
            <input
              type="text"
              value={searchQuery}
              onChange={handleSearchChange}
              placeholder="Search for anything (earbuds, TV, HDMI, Samsung...)"
              className="w-full bg-white text-[#191C1F] placeholder-[#77878F] text-sm rounded pl-4 pr-18 py-2.5 outline-none focus:ring-2 focus:ring-[#FA8232] transition-shadow"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute right-10 top-1/2 -translate-y-1/2 p-1 text-[#77878F] hover:text-[#191C1F] cursor-pointer"
              >
                <X size={16} />
              </button>
            )}
            <Search
              size={18}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#191C1F] pointer-events-none"
            />
          </div>

          {/* Actions */}
          <div className="order-2 sm:order-3 flex items-center gap-5 shrink-0">
            <button
              type="button"
              onClick={() => setCartOpen(true)}
              className="relative p-1.5 rounded-md hover:bg-white/10 transition-colors cursor-pointer group"
              aria-label="Open shopping cart"
            >
              <ShoppingCart
                size={24}
                className="transition-transform duration-200 group-hover:scale-110"
              />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1.5 min-w-5 h-5 px-1 rounded-full bg-white text-[#1B6392] text-[11px] font-bold flex items-center justify-center shadow animate-scale-in">
                  {cartCount}
                </span>
              )}
            </button>

            <Link
              to="/"
              className="relative p-1.5 rounded-md hover:bg-white/10 transition-colors group"
              aria-label="Wishlist count"
              title="Saved products"
            >
              <Heart
                size={24}
                className="transition-transform duration-200 group-hover:scale-110"
              />
              {wishlist.length > 0 && (
                <span className="absolute -top-1 -right-1.5 min-w-5 h-5 px-1 rounded-full bg-[#FA8232] text-white text-[11px] font-bold flex items-center justify-center shadow animate-scale-in">
                  {wishlist.length}
                </span>
              )}
            </Link>
          </div>
        </div>
      </div>
    </header>
  )
}
