import { Menu, Search } from "lucide-react"

export default function MobileHeader() {
  return (
    <div className="lg:hidden pt-4 px-5 mb-6 flex items-center gap-3">
      <button className="flex-shrink-0">
        <Menu size={28} className="text-white" strokeWidth={1.5} />
      </button>
      <span className="text-3xl font-bold tracking-tighter">B00</span>

      <div className="flex-1 flex items-center rounded-full px-4 py-2.5 gap-2 border border-zinc-800">
        <Search size={18} className="text-gray-600" strokeWidth={2} />
        <input
          type="text"
          placeholder="Search"
          className="bg-transparent outline-none w-full text-sm text-gray-400 placeholder-gray-600"
        />
      </div>
    </div>
  )
}
