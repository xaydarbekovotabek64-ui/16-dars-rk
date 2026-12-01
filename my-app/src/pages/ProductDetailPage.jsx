import {
  ArrowLeft,
  Check,
  ChevronLeft,
  ChevronRight,
  Heart,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingCart,
  Truck,
} from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { products } from '../../products.js'
import ProductCard from '../components/ProductCard.jsx'
import StarRating from '../components/StarRating.jsx'
import { useStore } from '../context/storeContext.js'
import {
  formatPrice,
  getColorMeta,
  getDiscountPercent,
} from '../utils/productHelpers.js'

function ProductDetailContent({ product }) {
  const navigate = useNavigate()
  const { addToCart, setCartOpen, toggleWishlist, wishlist } = useStore()
  const [activeImgIndex, setActiveImgIndex] = useState(0)
  const [selectedColor, setSelectedColor] = useState(
    product.color?.[0] ?? 'black',
  )
  const [quantity, setQuantity] = useState(1)

  const isWishlisted = wishlist.includes(product.id)
  const discount = getDiscountPercent(product)
  const images = product.img

  const relatedProducts = useMemo(
    () => products.filter((item) => item.id !== product.id).slice(0, 4),
    [product.id],
  )

  const handlePrevImage = () => {
    setActiveImgIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1))
  }

  const handleNextImage = () => {
    setActiveImgIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1))
  }

  const handleBuyNow = () => {
    addToCart(product, { quantity, color: selectedColor })
    setCartOpen(true)
  }

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 pt-6 animate-fade-in">
      {/* Breadcrumb + Back button */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#E4E7E9]">
        <nav className="flex items-center gap-2 text-xs text-[#5F6C72]">
          <Link to="/" className="hover:text-[#FA8232] transition-colors">
            Home
          </Link>
          <span>/</span>
          <Link to="/" className="hover:text-[#FA8232] transition-colors">
            Products
          </Link>
          <span>/</span>
          <span className="text-[#2DA5F3] font-medium truncate max-w-[220px] sm:max-w-none">
            {product.name}
          </span>
        </nav>

        <button
          type="button"
          onClick={() => navigate(-1)}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#191C1F] hover:text-[#FA8232] px-3 py-1.5 rounded border border-[#E4E7E9] hover:border-[#FA8232] transition-colors cursor-pointer"
        >
          <ArrowLeft size={14} />
          Back
        </button>
      </div>

      {/* Main 2-column detail grid */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 mb-16">
        {/* Left: Image Gallery */}
        <div className="lg:col-span-6 animate-fade-in-up">
          <div className="relative bg-[#F7F8F9] border border-[#E4E7E9] rounded-md overflow-hidden aspect-[4/3] flex items-center justify-center mb-4 group">
            {discount > 0 && (
              <span className="absolute top-4 left-4 z-10 bg-[#EFD33D] text-[#191C1F] text-xs font-bold px-3 py-1 rounded-xs uppercase shadow-xs">
                {discount}% OFF
              </span>
            )}

            <img
              key={images[activeImgIndex]}
              src={images[activeImgIndex]}
              alt={`${product.name} view ${activeImgIndex + 1}`}
              className="w-full h-full object-cover animate-scale-in"
            />

            {images.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={handlePrevImage}
                  aria-label="Previous image"
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 hover:bg-[#FA8232] text-[#191C1F] hover:text-white shadow-md flex items-center justify-center transition-all duration-200 cursor-pointer"
                >
                  <ChevronLeft size={20} />
                </button>
                <button
                  type="button"
                  onClick={handleNextImage}
                  aria-label="Next image"
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 hover:bg-[#FA8232] text-[#191C1F] hover:text-white shadow-md flex items-center justify-center transition-all duration-200 cursor-pointer"
                >
                  <ChevronRight size={20} />
                </button>
              </>
            )}
          </div>

          {/* Thumbnail strip */}
          <div className="grid grid-cols-3 gap-3">
            {images.map((imgUrl, idx) => {
              const isActive = idx === activeImgIndex
              return (
                <button
                  key={`${imgUrl}-${idx}`}
                  type="button"
                  onClick={() => setActiveImgIndex(idx)}
                  className={`relative rounded overflow-hidden aspect-[4/3] border-2 transition-all duration-200 cursor-pointer ${
                    isActive
                      ? 'border-[#FA8232] ring-2 ring-[#FA8232]/25 scale-[1.02]'
                      : 'border-[#E4E7E9] opacity-75 hover:opacity-100 hover:border-[#ADB7BC]'
                  }`}
                >
                  <img
                    src={imgUrl}
                    alt={`${product.name} thumbnail ${idx + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              )
            })}
          </div>
        </div>

        {/* Right: Product Info */}
        <div
          className="lg:col-span-6 flex flex-col animate-fade-in-up"
          style={{ animationDelay: '90ms' }}
        >
          <div className="mb-3">
            <StarRating count={product.yulduz} size={16} showLabel />
          </div>

          <h1 className="text-2xl sm:text-3xl font-bold text-[#191C1F] leading-snug mb-2">
            {product.name}
          </h1>

          <p className="text-sm text-[#5F6C72] mb-5">{product.description}</p>

          {/* Meta grid */}
          <div className="grid grid-cols-2 gap-3 text-xs py-3 px-4 rounded bg-[#F7F8F9] border border-[#E4E7E9] mb-5">
            <div>
              <span className="text-[#77878F]">Product ID: </span>
              <span className="font-semibold text-[#191C1F]">
                #{product.id}
              </span>
            </div>
            <div>
              <span className="text-[#77878F]">Availability: </span>
              <span className="font-semibold text-[#2DB224]">In Stock</span>
            </div>
            <div>
              <span className="text-[#77878F]">Route Param: </span>
              <code className="font-mono text-[#1B6392] bg-white px-1.5 py-0.5 rounded border border-[#E4E7E9]">
                /product/{product.id}
              </code>
            </div>
            <div>
              <span className="text-[#77878F]">Reviews: </span>
              <span className="font-semibold text-[#191C1F]">
                {product.yulduz} verified
              </span>
            </div>
          </div>

          {/* Price block */}
          <div className="flex flex-wrap items-center gap-3 pb-5 mb-5 border-b border-[#E4E7E9]">
            <span className="text-3xl font-bold text-[#2DA5F3]">
              {formatPrice(product.price)}
            </span>
            {typeof product.oldPrice === 'number' && (
              <span className="text-lg text-[#929FA5] line-through">
                {formatPrice(product.oldPrice)}
              </span>
            )}
            {discount > 0 && (
              <span className="bg-[#EFD33D] text-[#191C1F] text-xs font-bold px-2.5 py-1 rounded-xs uppercase">
                {discount}% OFF
              </span>
            )}
          </div>

          {/* Color Selector */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-2.5">
              <span className="text-sm font-medium text-[#191C1F]">
                Color:{' '}
                <span className="font-semibold text-[#FA8232]">
                  {getColorMeta(selectedColor).label}
                </span>
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              {product.color.map((clr) => {
                const meta = getColorMeta(clr)
                const active = selectedColor === clr
                return (
                  <button
                    key={clr}
                    type="button"
                    onClick={() => setSelectedColor(clr)}
                    aria-label={`Select color ${meta.label}`}
                    className={`w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200 cursor-pointer ${
                      active
                        ? 'ring-2 ring-offset-2 ring-[#FA8232] scale-110'
                        : 'hover:scale-105'
                    }`}
                    style={{
                      backgroundColor: meta.hex,
                      border: `1.5px solid ${meta.border}`,
                    }}
                    title={meta.label}
                  >
                    {active && (
                      <Check
                        size={14}
                        className={
                          clr === 'white' || clr === 'silver' || clr === 'gold'
                            ? 'text-[#191C1F]'
                            : 'text-white'
                        }
                      />
                    )}
                  </button>
                )
              })}
            </div>
          </div>

          {/* Quantity + CTA buttons */}
          <div className="flex flex-wrap items-stretch gap-3 mb-6">
            <div className="inline-flex items-center border border-[#E4E7E9] rounded h-12 bg-white">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
                className="w-11 h-full flex items-center justify-center text-[#475156] hover:text-[#191C1F] hover:bg-[#F7F8F9] transition-colors cursor-pointer"
              >
                <Minus size={16} />
              </button>
              <span className="w-10 text-center text-sm font-semibold text-[#191C1F]">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => q + 1)}
                aria-label="Increase quantity"
                className="w-11 h-full flex items-center justify-center text-[#475156] hover:text-[#191C1F] hover:bg-[#F7F8F9] transition-colors cursor-pointer"
              >
                <Plus size={16} />
              </button>
            </div>

            <button
              type="button"
              onClick={() =>
                addToCart(product, { quantity, color: selectedColor })
              }
              className="flex-1 min-w-[180px] h-12 bg-[#FA8232] hover:bg-[#e57123] text-white font-semibold text-sm uppercase tracking-wide rounded inline-flex items-center justify-center gap-2 shadow-sm hover:shadow transition-all duration-200 active:scale-98 cursor-pointer"
            >
              <ShoppingCart size={18} />
              Add to Cart
            </button>

            <button
              type="button"
              onClick={handleBuyNow}
              className="h-12 px-6 border-2 border-[#FA8232] text-[#FA8232] hover:bg-[#FA8232] hover:text-white font-semibold text-sm uppercase tracking-wide rounded transition-all duration-200 cursor-pointer"
            >
              Buy Now
            </button>

            <button
              type="button"
              onClick={() => toggleWishlist(product)}
              aria-label="Toggle wishlist"
              className={`w-12 h-12 rounded border flex items-center justify-center transition-all duration-200 cursor-pointer ${
                isWishlisted
                  ? 'border-[#FA8232] bg-[#FA8232]/10 text-[#FA8232]'
                  : 'border-[#E4E7E9] text-[#475156] hover:border-[#FA8232] hover:text-[#FA8232]'
              }`}
            >
              <Heart
                size={20}
                className={isWishlisted ? 'fill-[#FA8232]' : undefined}
              />
            </button>
          </div>

          {/* Guarantees */}
          <div className="mt-auto grid grid-cols-1 sm:grid-cols-2 gap-3 pt-5 border-t border-[#E4E7E9] text-xs text-[#475156]">
            <div className="flex items-center gap-2.5 p-3 rounded border border-[#E4E7E9]">
              <Truck size={18} className="text-[#FA8232] shrink-0" />
              <div>
                <p className="font-semibold text-[#191C1F]">Fast Delivery</p>
                <p className="text-[#77878F]">Free shipping over $100</p>
              </div>
            </div>
            <div className="flex items-center gap-2.5 p-3 rounded border border-[#E4E7E9]">
              <ShieldCheck size={18} className="text-[#2DB224] shrink-0" />
              <div>
                <p className="font-semibold text-[#191C1F]">
                  1 Year Warranty
                </p>
                <p className="text-[#77878F]">100% genuine product</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Products */}
      <section className="pt-8 border-t border-[#E4E7E9]">
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-xl font-semibold text-[#191C1F]">
            Related Products
          </h2>
          <Link
            to="/"
            className="text-sm font-medium text-[#2DA5F3] hover:text-[#FA8232] transition-colors"
          >
            Browse All Products →
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {relatedProducts.map((item, idx) => (
            <ProductCard key={item.id} product={item} index={idx} />
          ))}
        </div>
      </section>
    </main>
  )
}

export default function ProductDetailPage() {
  const { id } = useParams()
  const product = products.find((item) => item.id === Number(id))

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [id])

  if (!product) {
    return (
      <main className="max-w-3xl mx-auto px-4 py-20 text-center animate-fade-in">
        <div className="bg-[#F7F8F9] border border-[#E4E7E9] rounded-lg p-10">
          <p className="text-5xl font-bold text-[#FA8232] mb-3">404</p>
          <h1 className="text-2xl font-bold text-[#191C1F] mb-2">
            Product Not Found
          </h1>
          <p className="text-sm text-[#77878F] mb-6">
            No product matched ID <span className="font-mono">"{id}"</span>.
          </p>
          <Link
            to="/"
            className="inline-flex items-center gap-2 bg-[#FA8232] hover:bg-[#e57123] text-white text-sm font-semibold px-6 py-3 rounded transition-colors"
          >
            <ArrowLeft size={16} />
            Back to All Products
          </Link>
        </div>
      </main>
    )
  }

  return <ProductDetailContent key={product.id} product={product} />
}
