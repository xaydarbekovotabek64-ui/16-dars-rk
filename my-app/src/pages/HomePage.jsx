import { ArrowRight, RotateCcw, SlidersHorizontal, Sparkles } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { products } from '../../products.js'
import ProductCard from '../components/ProductCard.jsx'
import { useStore } from '../context/storeContext.js'
import { getColorMeta, getDiscountPercent } from '../utils/productHelpers.js'

export default function HomePage() {
  const { searchQuery, setSearchQuery } = useStore()
  const [selectedColor, setSelectedColor] = useState('all')
  const [onlyDeals, setOnlyDeals] = useState(false)
  const [sortBy, setSortBy] = useState('default')

  const availableColors = useMemo(() => {
    const set = new Set()
    products.forEach((p) => p.color.forEach((c) => set.add(c)))
    return Array.from(set)
  }, [])

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()

    const list = products.filter((product) => {
      const matchesQuery =
        !query ||
        product.name.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query)
      const matchesColor =
        selectedColor === 'all' || product.color.includes(selectedColor)
      const matchesDeal = !onlyDeals || getDiscountPercent(product) > 0
      return matchesQuery && matchesColor && matchesDeal
    })

    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => a.price - b.price)
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => b.price - a.price)
    }
    if (sortBy === 'rating') {
      return [...list].sort((a, b) => b.yulduz - a.yulduz)
    }
    return list
  }, [searchQuery, selectedColor, onlyDeals, sortBy])

  const resetFilters = () => {
    setSearchQuery('')
    setSelectedColor('all')
    setOnlyDeals(false)
    setSortBy('default')
  }

  const featuredDeal = products.find((p) => p.off === 25) || products[0]

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 pt-6 animate-fade-in">
      {/* Compact Featured Banner */}
      <section className="mb-8 rounded-lg bg-[#F2F4F5] border border-[#E4E7E9] p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 overflow-hidden">
        <div className="max-w-xl animate-fade-in-up">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#2DA5F3] mb-2">
            <Sparkles size={14} />
            Featured Electronics
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#191C1F] leading-tight mb-2">
            {featuredDeal.name}
          </h1>
          <p className="text-sm text-[#475156] mb-5">
            {featuredDeal.description} — save up to{' '}
            <span className="font-semibold text-[#FA8232]">
              {getDiscountPercent(featuredDeal)}% OFF
            </span>{' '}
            today. Click any product card to explore its dynamic{' '}
            <code className="px-1.5 py-0.5 rounded bg-white border border-[#E4E7E9] text-xs font-mono text-[#1B6392]">
              /product/:id
            </code>{' '}
            detail page.
          </p>
          <Link
            to={`/product/${featuredDeal.id}`}
            className="inline-flex items-center gap-2 bg-[#FA8232] hover:bg-[#e57123] text-white text-sm font-semibold px-6 py-3 rounded transition-all duration-200 hover:shadow-md active:scale-98"
          >
            Shop Now — ${featuredDeal.price}
            <ArrowRight size={16} />
          </Link>
        </div>

        <Link
          to={`/product/${featuredDeal.id}`}
          className="relative w-full md:w-72 h-48 rounded-md overflow-hidden bg-white border border-[#E4E7E9] shrink-0 group"
        >
          <span className="absolute top-3 right-3 z-10 bg-[#2DA5F3] text-white text-xs font-bold px-2.5 py-1 rounded-full shadow">
            ${featuredDeal.price}
          </span>
          <img
            src={featuredDeal.img[0]}
            alt={featuredDeal.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-108"
          />
        </Link>
      </section>

      {/* Section Title + Filter/Sort Controls */}
      <section className="mb-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-[#E4E7E9]">
        <div>
          <h2 className="text-xl font-semibold text-[#191C1F]">
            All Products
          </h2>
          <p className="text-xs text-[#77878F] mt-0.5">
            Showing{' '}
            <span className="font-semibold text-[#191C1F]">
              {filteredProducts.length}
            </span>{' '}
            of {products.length} products
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {/* Color filter pills */}
          <div className="flex flex-wrap items-center gap-1.5 bg-[#F7F8F9] border border-[#E4E7E9] rounded-md p-1">
            <button
              type="button"
              onClick={() => setSelectedColor('all')}
              className={`px-2.5 py-1 rounded text-xs font-medium transition-colors cursor-pointer ${
                selectedColor === 'all'
                  ? 'bg-[#191C1F] text-white'
                  : 'text-[#475156] hover:bg-white'
              }`}
            >
              All Colors
            </button>
            {availableColors.map((clr) => {
              const meta = getColorMeta(clr)
              const active = selectedColor === clr
              return (
                <button
                  key={clr}
                  type="button"
                  onClick={() => setSelectedColor(active ? 'all' : clr)}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded text-xs font-medium transition-all cursor-pointer ${
                    active
                      ? 'bg-white text-[#191C1F] ring-1 ring-[#FA8232] shadow-xs'
                      : 'text-[#475156] hover:bg-white'
                  }`}
                >
                  <span
                    className="w-2.5 h-2.5 rounded-full border"
                    style={{
                      backgroundColor: meta.hex,
                      borderColor: meta.border,
                    }}
                  />
                  {meta.label}
                </button>
              )
            })}
          </div>

          {/* Discount filter */}
          <button
            type="button"
            onClick={() => setOnlyDeals((prev) => !prev)}
            className={`px-3 py-1.5 rounded border text-xs font-semibold transition-all cursor-pointer ${
              onlyDeals
                ? 'bg-[#EFD33D] border-[#EFD33D] text-[#191C1F]'
                : 'bg-white border-[#E4E7E9] text-[#475156] hover:border-[#191C1F]'
            }`}
          >
            On Sale Only
          </button>

          {/* Sort select */}
          <div className="inline-flex items-center gap-2 bg-white border border-[#E4E7E9] rounded px-3 py-1.5">
            <SlidersHorizontal size={14} className="text-[#77878F]" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              aria-label="Sort products"
              className="text-xs font-medium text-[#191C1F] bg-transparent outline-none cursor-pointer"
            >
              <option value="default">Sort: Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Most Reviewed</option>
            </select>
          </div>
        </div>
      </section>

      {/* Product Grid */}
      {filteredProducts.length > 0 ? (
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {filteredProducts.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </section>
      ) : (
        <div className="py-16 text-center bg-[#F7F8F9] rounded-lg border border-dashed border-[#E4E7E9] animate-fade-in">
          <p className="text-base font-medium text-[#191C1F] mb-1">
            No matching products found
          </p>
          <p className="text-sm text-[#77878F] mb-4">
            Try clearing your search or selecting a different color filter.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex items-center gap-2 bg-[#FA8232] hover:bg-[#e57123] text-white text-sm font-semibold px-4 py-2 rounded transition-colors cursor-pointer"
          >
            <RotateCcw size={15} />
            Reset Filters
          </button>
        </div>
      )}
    </main>
  )
}
