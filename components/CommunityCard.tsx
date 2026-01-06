interface CommunityCardProps {
  onOpenLoginModal?: () => void
}

export default function CommunityCard({ onOpenLoginModal }: CommunityCardProps) {
  return (
    <div className="border-glow rounded-3xl p-6 transition">
      <h3 className="text-2xl font-bold mb-3">Questions Community</h3>
      <p className="text-gray-400 text-sm mb-6 leading-relaxed">The questions community, chat, and discussion.</p>
      <button
        onClick={onOpenLoginModal}
        className="border-glow border-glow-pulsing w-full bg-cyan-400 text-black font-bold py-3 px-6 rounded-full hover:bg-cyan-300 transition text-sm tracking-wide"
      >
        JOIN NOW
      </button>
    </div>
  )
}
