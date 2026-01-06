import { Heart, MessageCircle } from "lucide-react"

// Helper function to format timestamp to human-readable format
function formatTimestamp(timestamp: string): string {
  const date = new Date(timestamp)
  const now = new Date()
  const diffMs = now.getTime() - date.getTime()
  const diffMins = Math.floor(diffMs / 60000)
  const diffHours = Math.floor(diffMs / 3600000)
  const diffDays = Math.floor(diffMs / 86400000)
  const diffWeeks = Math.floor(diffDays / 7)
  const diffMonths = Math.floor(diffDays / 30)
  const diffYears = Math.floor(diffDays / 365)

  if (diffMins < 1) return "just now"
  if (diffMins < 60) return `${diffMins}m`
  if (diffHours < 24) return `${diffHours}h`
  if (diffDays < 7) return `${diffDays}d`
  if (diffWeeks < 4) return `${diffWeeks}w`
  if (diffMonths < 12) return `${diffMonths}mo`
  return `${diffYears}y`
}

interface CommentCardProps {
  name: string
  mbti: string
  zodiac: string
  timestamp: string
  content: string
  likes: number
  replies: number
  avatar: string
  onOpenLoginModal?: () => void
}

export default function CommentCard({
  name,
  mbti,
  zodiac,
  timestamp,
  content,
  likes,
  replies,
  avatar,
  onOpenLoginModal,
}: CommentCardProps) {
  const timeAgo = formatTimestamp(timestamp)
  return (
    <div className="border-glow rounded-2xl p-5 transition">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className={`w-12 h-12 ${avatar} rounded-full flex-shrink-0`} />
          <div className="flex flex-col">
            <div className="flex items-center gap-2">
              <span className="font-bold text-base">{name}</span>
            </div>
            <div className="flex items-center gap-2 text-xs text-gray-600">
              <span>{mbti}</span>
              <span>{zodiac}</span>
            </div>
          </div>
        </div>
        <span className="text-gray-600 text-xs font-medium">{timeAgo}</span>
      </div>

      <p className="text-sm text-gray-200 mb-4 leading-relaxed">{content}</p>

      <div className="flex justify-between items-center pt-3 border-t border-zinc-800">
        <div className="flex gap-4 text-xs text-gray-600">
          <button onClick={onOpenLoginModal} className="flex items-center gap-1 hover:text-gray-400 transition">
            <Heart size={16} /> {likes}
          </button>
          <span className="flex items-center gap-1"><MessageCircle size={16} /> {replies}</span>
        </div>
        <button
          onClick={onOpenLoginModal}
          className="text-gray-600 text-xs font-medium hover:text-gray-400 transition"
        >
          Reply
        </button>
      </div>
    </div>
  )
}
