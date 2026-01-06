import { Menu, Search } from "lucide-react"

interface HeaderProps {
  onOpenLoginModal?: () => void
}

export default function Header({ onOpenLoginModal }: HeaderProps) {
  return (
    <div className="hidden lg:flex sticky top-0 h-16 bg-black items-center justify-between px-6 z-50">
      <div className="flex items-center gap-2">
        <Menu size={24} className="text-white cursor-pointer" strokeWidth={1.5} />
        <span className="font-budokan text-xl font-bold tracking-tighter">BOO</span>
      </div>

      <div className="flex-1 w-full mx-4 flex items-center rounded-full px-4 py-2.5 gap-2 border-glow">
        <Search size={18} className="text-gray-400" strokeWidth={2} />
        <input
          type="text"
          placeholder="Search"
          className="bg-transparent outline-none w-full text-sm text-gray-200 placeholder-gray-500"
        />
      </div>

      <button
        onClick={onOpenLoginModal}
        className="border-glow border-glow-pulsing bg-cyan-400 text-black font-bold py-2.5 px-6 rounded-full hover:bg-cyan-300 transition text-sm"
      >
        SIGN IN
      </button>
    </div>
  )
}
