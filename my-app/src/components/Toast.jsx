import { CheckCircle2 } from 'lucide-react'
import { useStore } from '../context/storeContext.js'

export default function Toast() {
  const { toast } = useStore()
  if (!toast) return null

  return (
    <div className="fixed bottom-5 right-5 z-50 animate-pop-toast pointer-events-none">
      <div className="bg-[#191C1F] text-white text-xs sm:text-sm font-medium px-4 py-3 rounded-md shadow-xl flex items-center gap-2.5 border border-white/10">
        <CheckCircle2 size={18} className="text-[#2DB224] shrink-0" />
        <span>{toast.message}</span>
      </div>
    </div>
  )
}
