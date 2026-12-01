import { Star } from 'lucide-react'

export default function StarRating({ count, size = 14, showLabel = false }) {
  return (
    <div className="flex items-center gap-1.5">
      <div className="flex items-center gap-0.5 text-[#FA8232]">
        {[0, 1, 2, 3, 4].map((index) => (
          <Star
            key={index}
            size={size}
            className="fill-[#FA8232] text-[#FA8232]"
          />
        ))}
      </div>
      <span className="text-xs font-medium text-[#77878F]">
        ({count}){showLabel ? ' User feedback' : ''}
      </span>
    </div>
  )
}
