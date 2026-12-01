import { Eye, Heart, ShoppingCart } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useStore } from '../context/storeContext.js'
import {
  formatPrice,
  getColorMeta,
  getDiscountPercent,
} from '../utils/productHelpers.js'
import StarRating from './StarRating.jsx'

export default function ProductCard({ product, index = 0 }) {
  const { addToCart, toggleWishlist, wishlist } = useStore()
  const isWishlisted = wishlist.includes(product.id)
  const discount = getDiscountPercent(product)

  return (
    <article
      style={{ animationDelay: `${Math.min(index * 45, 450)}ms` }}
      className="animate-fade-in-up group relative bg-white border border-[#E4E7E9] rounded-md p-4 flex flex-col justify-between transition-all duration-300 hover:border-[#FA8232]/50 hover:shadow-[0_14px_30px_rgba(25,28,31,0.09)] hover:-translate-y-1"
    >
      {/* Badge */}
      {discount > 0 && (
        <span className="absolute top-3 left-3 z-10 bg-[#EFD33D] text-[#191C1F] text-[11px] font-bold px-2.5 py-1 rounded-xs tracking-wide uppercase shadow-xs">
          {discount}% OFF
        </span>
      )}

      {/* Image + Hover quick actions */}
      <div className="relative mb-4 rounded bg-[#F7F8F9] overflow-hidden aspect-[4/3] flex items-center justify-center">
        <Link
          to={`/product/${product.id}`}
          className="w-full h-full block overflow-hidden"
        >
          <img
            src={product.img[0]}
            alt={product.name}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-108"
          />
        </Link>

        {/* Quick actions overlay */}
        <div className="absolute inset-0 bg-[#191C1F]/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-2.5 pointer-events-none">
          <button
            type="button"
            onClick={() => toggleWishlist(product)}
            aria-label="Toggle wishlist"
            className={`pointer-events-auto w-10 h-10 rounded-full flex items-center justify-center shadow-md transition-all duration-200 hover:scale-110 cursor-pointer ${
              isWishlisted
                ? 'bg-[#FA8232] text-white'
                : 'bg-white text-[#191C1F] hover:bg-[#FA8232] hover:text-white'
            }`}
          >
            <Heart
              size={18}
              className={isWishlisted ? 'fill-white' : undefined}
            />
          </button>

          <button
            type="button"
            onClick={() => addToCart(product)}
            aria-label="Add to cart"
            className="pointer-events-auto w-10 h-10 rounded-full bg-white text-[#191C1F] hover:bg-[#FA8232] hover:text-white flex items-center justify-center shadow-md transition-all duration-200 hover:scale-110 cursor-pointer"
          >
            <ShoppingCart size={18} />
          </button>

          <Link
            to={`/product/${product.id}`}
            aria-label={`View ${product.name}`}
            className="pointer-events-auto w-10 h-10 rounded-full bg-white text-[#191C1F] hover:bg-[#FA8232] hover:text-white flex items-center justify-center shadow-md transition-all duration-200 hover:scale-110"
          >
            <Eye size={18} />
          </Link>
        </div>
      </div>

      {/* Info */}
      <div className="flex flex-col flex-1">
        <div className="mb-1.5">
          <StarRating count={product.yulduz} size={13} />
        </div>

        <Link
          to={`/product/${product.id}`}
          className="text-sm font-medium text-[#191C1F] hover:text-[#FA8232] transition-colors line-clamp-2 leading-snug mb-1"
        >
          {product.name}
        </Link>

        <p className="text-xs text-[#77878F] line-clamp-1 mb-3">
          {product.description}
        </p>

        {/* Bottom row: price + color swatches */}
        <div className="mt-auto pt-2 border-t border-[#F2F4F5] flex items-center justify-between gap-2">
          <div className="flex items-baseline gap-2">
            <span className="text-base font-semibold text-[#2DA5F3]">
              {formatPrice(product.price)}
            </span>
            {typeof product.oldPrice === 'number' && (
              <span className="text-xs text-[#929FA5] line-through">
                {formatPrice(product.oldPrice)}
              </span>
            )}
          </div>

          <div className="flex items-center gap-1" title="Available colors">
            {product.color.map((clr) => {
              const meta = getColorMeta(clr)
              return (
                <span
                  key={clr}
                  className="w-3.5 h-3.5 rounded-full border"
                  style={{
                    backgroundColor: meta.hex,
                    borderColor: meta.border,
                  }}
                  title={meta.label}
                />
              )
            })}
          </div>
        </div>
      </div>
    </article>
  )
}
