import { Music, Heart, Mail, User, Database, BookOpen, HelpCircle } from "lucide-react"

export default function Sidebar() {
  return (
    <div className="hidden h-[calc(100vh-4rem)] lg:flex lg:w-64 flex-col bg-black">
      <div className="flex-1 p-6 overflow-y-auto">
        <nav className="space-y-4">
          <div className="flex items-center gap-3 text-cyan-400 cursor-pointer hover:text-cyan-300 transition">
            <Music size={20} />
            <span className="font-medium">Home</span>
          </div>
          <div className="flex items-center gap-3 text-gray-400 cursor-pointer hover:text-gray-300 transition">
            <Heart size={20} />
            <span className="font-medium">Match</span>
          </div>
          <div className="flex items-center gap-3 text-gray-400 cursor-pointer hover:text-gray-300 transition">
            <Mail size={20} />
            <span className="font-medium">Messages</span>
          </div>
          <div className="flex items-center gap-3 text-gray-400 cursor-pointer hover:text-gray-300 transition">
            <User size={20} />
            <span className="font-medium">Profile</span>
          </div>
          <div className="flex items-center gap-3 text-gray-400 cursor-pointer hover:text-gray-300 transition">
            <Database size={20} />
            <span className="font-medium">Personality Database</span>
          </div>
          <div className="flex items-center gap-3 text-gray-400 cursor-pointer hover:text-gray-300 transition">
            <BookOpen size={20} />
            <span className="font-medium">Personality Tests</span>
          </div>
          <div className="flex items-center gap-3 text-gray-400 cursor-pointer hover:text-gray-300 transition">
            <HelpCircle size={20} />
            <span className="font-medium">Resources</span>
          </div>
        </nav>
      </div>
      <div className="p-6 border-zinc-900 text-xs text-gray-600 space-y-2">
        <div className="text-xs mt-4">We stand for love 💙</div>
        <div className="flex flex-row items-center gap-2">
          <div className="cursor-pointer hover:text-gray-400">Terms</div>
          <div className="cursor-pointer hover:text-gray-400">Privacy</div>
          <div className="cursor-pointer hover:text-gray-400">FAQ</div>
          <div className="cursor-pointer hover:text-gray-400">Safety Tips</div>
        </div>
        <div className="text-xs">© 2026 Boo Enterprises, Inc.</div>
      </div>
    </div>
  )
}
