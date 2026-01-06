interface QuestionCardProps {
  title: string
  date: string
  commentCount: number
  onOpenLoginModal?: () => void
}

export default function QuestionCard({ title, date, commentCount, onOpenLoginModal }: QuestionCardProps) {
  return (
    <div className="border-glow rounded-3xl p-6 transition">
      <div className="text-xs text-gray-600 font-medium mb-3 tracking-wide uppercase">Question of the Day</div>
      <div className="flex justify-between items-start gap-3 mb-6">
        <h3 className="text-xl lg:text-2xl font-bold leading-tight text-balance">{title}</h3>
        <span className="text-gray-600 text-sm whitespace-nowrap font-medium">{date}</span>
      </div>
      <div className="flex justify-between items-center pt-4 border-t border-zinc-800">
        <span className="text-gray-600 text-sm font-medium">{commentCount}</span>
        <button
          onClick={onOpenLoginModal}
          className="text-cyan-400 text-sm font-semibold hover:text-cyan-300 transition"
        >
          Comment
        </button>
      </div>
    </div>
  )
}
