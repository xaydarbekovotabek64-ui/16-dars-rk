import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="bg-[#191C1F] text-[#ADB7BC] mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 border-b border-white/10">
        <div>
          <Link to="/" className="inline-flex items-center gap-2.5 mb-2">
            <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center">
              <div className="w-4 h-4 rounded-full border-[4px] border-[#FA8232]" />
            </div>
            <span className="text-xl font-bold text-white tracking-tight">
              CLICON
            </span>
          </Link>
          <p className="text-sm text-[#77878F] max-w-md">
            Electronics, smart TVs, audio gear, and everyday tech with dynamic
            product routing powered by React Router &amp; useParams.
          </p>
        </div>

        <div className="flex flex-wrap gap-6 text-sm">
          <Link to="/" className="hover:text-white transition-colors">
            All Products
          </Link>
          <Link to="/product/1" className="hover:text-white transition-colors">
            Earbuds (#1)
          </Link>
          <Link to="/product/6" className="hover:text-white transition-colors">
            25% OFF Deal (#6)
          </Link>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 text-xs text-[#77878F] flex items-center justify-between">
        <span>Clicon eCommerce — React + Tailwind CSS + useParams</span>
        <span>16 Featured Products</span>
      </div>
    </footer>
  )
}
