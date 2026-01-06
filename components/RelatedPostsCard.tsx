import { forwardRef } from "react"
import RelatedPostPlaceholder from "./RelatedPostPlaceholder"

interface RelatedQuestion {
  id: string
  title: string
  date: string
  likes: number
  replies: number
}

interface RelatedPostsCardProps {
  questions: RelatedQuestion[]
  isLoading?: boolean
}

const RelatedPostsCard = forwardRef<HTMLDivElement, RelatedPostsCardProps>(
  ({ questions, isLoading = false }, ref) => {
    return (
      <div ref={ref} className="hidden lg:flex lg:w-96 flex-col bg-black overflow-y-auto scrollbar-hide">
        <div className="p-6">
          <h3 className="text-xl font-bold mb-6">Related Posts</h3>
          <div className="space-y-4">
            {questions.length === 0 && isLoading ? (
              <>
                <RelatedPostPlaceholder />
                <RelatedPostPlaceholder />
                <RelatedPostPlaceholder />
              </>
            ) : (
              <>
                {questions.map((question) => (
                  <div
                    key={question.id}
                    className="border-glow rounded-xl p-4 transition cursor-pointer"
                  >
                    <div className="text-xs text-gray-600 font-medium mb-2">Question of the Day</div>
                    <h4 className="text-sm font-bold text-white mb-3 leading-tight line-clamp-3">{question.title}</h4>
                    <div className="flex items-center justify-between text-xs text-gray-600 mb-3">
                      <span>{question.date}</span>
                    </div>
                    <div className="flex items-center gap-4 text-xs text-gray-600">
                      <span>❤️ {question.likes}</span>
                      <span>💬 {question.replies}</span>
                    </div>
                  </div>
                ))}
                {isLoading && (
                  <>
                    <RelatedPostPlaceholder />
                    <RelatedPostPlaceholder />
                  </>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    )
  }
)

RelatedPostsCard.displayName = "RelatedPostsCard"

export default RelatedPostsCard
