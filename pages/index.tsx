import { useState, useEffect, useRef } from "react"
import SEO from "@/components/SEO"
import Header from "@/components/Header"
import Sidebar from "@/components/Sidebar"
import MobileHeader from "@/components/MobileHeader"
import QuestionCard from "@/components/QuestionCard"
import CommunityCard from "@/components/CommunityCard"
import CommentCard from "@/components/CommentCard"
import RelatedPostsCard from "@/components/RelatedPostsCard"
import CommentPlaceholder from "@/components/CommentPlaceholder"
import LoginModal from "@/components/LoginModal"
import { ChevronLeft } from "lucide-react"
import Universes from "@/components/Universes"

interface UserComment {
    id: string
    name: string
    mbti: string
    zodiac: string
    timestamp: string // ISO 8601 date string
    content: string
    likes: number
    replies: number
    avatar: string
}

interface RelatedQuestion {
    id: string
    title: string
    date: string
    likes: number
    replies: number
}

const universes = [
    { name: "#memes", souls: "5.6M" },
    { name: "#psychology", souls: "5.1M" },
    { name: "#history", souls: "4.3M" },
    { name: "#culture", souls: "4.2M" },
    { name: "#learning", souls: "4.2M" },
    { name: "#science", souls: "3.4M" },
    { name: "#videos", souls: "3.1M" },
    { name: "#languages", souls: "2.5M" },
    { name: "#philosophy", souls: "2.4M" },
    { name: "#sports", souls: "2.1M" },
    { name: "#relationshipadvice", souls: "1.4M" },
    { name: "#fitness", souls: "1.1M" },
    { name: "#fashion", souls: "755k" },
    { name: "#country", souls: "643k" },
    { name: "#television", souls: "569k" },
    { name: "#news", souls: "378k" },
    { name: "#sex", souls: "155k" },
    { name: "#health", souls: "32k" },
    { name: "#work", souls: "22k" },
    { name: "#finance", souls: "20k" },
]

const comments: UserComment[] = [
    {
        id: "1",
        name: "Phoebe",
        mbti: "INFJ",
        zodiac: "Aquarius",
        timestamp: "2025-01-06T10:30:00+07:00",
        content: "A healthy relationship requires both adventure and peace. 💘",
        likes: 293,
        replies: 19,
        avatar: "bg-gradient-to-br from-purple-300 to-purple-500",
    },
    {
        id: "2",
        name: "Kostas",
        mbti: "INFP",
        zodiac: "Cancer",
        timestamp: "2026-01-05T14:20:00+07:00",
        content: "Finding the right balance between spontaneity and stability...",
        likes: 156,
        replies: 8,
        avatar: "bg-gradient-to-br from-blue-300 to-blue-500",
    },
    {
        id: "3",
        name: "Kostas",
        mbti: "INFP",
        zodiac: "Cancer",
        timestamp: "2026-01-04T09:15:00+07:00",
        content: "Finding the right balance between spontaneity and stability...",
        likes: 156,
        replies: 8,
        avatar: "bg-gradient-to-br from-blue-300 to-blue-500",
    },
    {
        id: "4",
        name: "Ariel",
        mbti: "INFJ",
        zodiac: "Cancer",
        timestamp: "2026-01-03T16:45:00+07:00",
        content: "I'd like both...",
        likes: 156,
        replies: 8,
        avatar: "bg-gradient-to-br from-blue-300 to-blue-500",
    },
    {
        id: "5",
        name: "Derek",
        mbti: "INTP",
        zodiac: "Gemini",
        timestamp: "2026-01-02T11:00:00+07:00",
        content: "I guess what's matter is the person.",
        likes: 156,
        replies: 8,
        avatar: "bg-gradient-to-br from-blue-300 to-blue-500",
    },
]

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

const relatedQuestions: RelatedQuestion[] = [
    {
        id: "1",
        title: "If you had a theme song that played when you entered a room, what would it be?",
        date: "1/6/2026",
        likes: 121,
        replies: 985,
    },
    {
        id: "2",
        title: "What's the last thing that made you feel genuinely excited?",
        date: "1/5/2026",
        likes: 343,
        replies: 3704,
    },
    {
        id: "3",
        title: "Do you prefer deep conversations or light banter?",
        date: "1/4/2026",
        likes: 520,
        replies: 4038,
    },
    {
        id: "4",
        title: "If you could live anywhere for a year, where?",
        date: "1/2/2026",
        likes: 377,
        replies: 4323,
    },
    {
        id: "5",
        title: "What makes you laugh the most?",
        date: "11/6/2025",
        likes: 315,
        replies: 3630,
    },
    {
        id: "6",
        title: "What's the last thing that made you feel genuinely excited?",
        date: "1/5/2026",
        likes: 343,
        replies: 3704,
    },
    {
        id: "7",
        title: "Do you prefer deep conversations or light banter?",
        date: "1/4/2026",
        likes: 520,
        replies: 4038,
    },
    {
        id: "8",
        title: "If you could live anywhere for a year, where?",
        date: "1/2/2026",
        likes: 377,
        replies: 4323,
    },
    {
        id: "9",
        title: "What makes you laugh the most?",
        date: "11/6/2025",
        likes: 315,
        replies: 3630,
    },
]

export default function Page() {
    const [sortBy, setSortBy] = useState("best")
    const [displayedComments, setDisplayedComments] = useState<UserComment[]>([])
    const [displayedQuestions, setDisplayedQuestions] = useState<RelatedQuestion[]>([])
    const [isLoadingComments, setIsLoadingComments] = useState(true)
    const [isLoadingQuestions, setIsLoadingQuestions] = useState(true)
    const [isLoginModalOpen, setIsLoginModalOpen] = useState(false)
    const commentsContainerRef = useRef<HTMLDivElement>(null)
    const questionsContainerRef = useRef<HTMLDivElement>(null)

    // Auto-open login modal on mount
    useEffect(() => {
        setIsLoginModalOpen(true)
    }, [])

    // Initial load and sort by filter
    useEffect(() => {
        setIsLoadingComments(true)

        // Sort comments based on selected filter
        let sortedComments = [...comments]
        if (sortBy === "new") {
            sortedComments.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
        } else {
            // "best" sorting - keep original order (by likes)
            sortedComments = [...comments]
        }

        // Simulate initial loading
        setTimeout(() => {
            setDisplayedComments(sortedComments.slice(0, 2))
            setIsLoadingComments(false)
        }, 300)
    }, [sortBy])

    // Initial load for questions
    useEffect(() => {
        setTimeout(() => {
            setDisplayedQuestions(relatedQuestions.slice(0, 6))
            setIsLoadingQuestions(false)
        }, 800)
    }, [])

    // Scroll detection for comments
    useEffect(() => {
        const container = commentsContainerRef.current
        if (!container) return

        const handleScroll = () => {
            const scrollPercentage = (container.scrollTop / (container.scrollHeight - container.clientHeight)) * 100

            if (scrollPercentage >= 80 && displayedComments.length < comments.length && !isLoadingComments) {
                setIsLoadingComments(true)

                // Sort comments based on selected filter
                let sortedComments = [...comments]
                if (sortBy === "new") {
                    sortedComments.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
                }

                // Simulate loading more comments
                setTimeout(() => {
                    const nextBatch = sortedComments.slice(displayedComments.length, displayedComments.length + 2)
                    setDisplayedComments([...displayedComments, ...nextBatch])
                    setIsLoadingComments(false)
                }, 600)
            }
        }

        container.addEventListener('scroll', handleScroll)
        return () => container.removeEventListener('scroll', handleScroll)
    }, [displayedComments, isLoadingComments, sortBy])

    // Scroll detection for related questions
    useEffect(() => {
        const container = questionsContainerRef.current
        if (!container) return

        const handleScroll = () => {
            const scrollPercentage = (container.scrollTop / (container.scrollHeight - container.clientHeight)) * 100

            if (scrollPercentage >= 80 && displayedQuestions.length < relatedQuestions.length && !isLoadingQuestions) {
                setIsLoadingQuestions(true)
                // Simulate loading more questions
                setTimeout(() => {
                    const nextBatch = relatedQuestions.slice(displayedQuestions.length, displayedQuestions.length + 2)
                    setDisplayedQuestions([...displayedQuestions, ...nextBatch])
                    setIsLoadingQuestions(false)
                }, 600)
            }
        }

        container.addEventListener('scroll', handleScroll)
        return () => container.removeEventListener('scroll', handleScroll)
    }, [displayedQuestions, isLoadingQuestions])


    return (
        <div className="h-screen bg-black text-white font-sans flex flex-col overflow-hidden">
            <SEO
                title="What would you choose: a relationship full of adventure | Questions Universe - 11/07/2025 24:00"
                description="What would you choose: a relationship full of adventures or a peaceful one? - 595 Likes, 4077 Comments."
                url="https://boo.world/u/questions/dwsQOX/what-would-you-choose-a-relationship-full-of"
            />

            <Header onOpenLoginModal={() => setIsLoginModalOpen(true)} />

            <div className="flex-1 flex overflow-hidden">
                <Sidebar />
                <Universes universes={universes} />
                {/* Center Content Area */}
                <div ref={commentsContainerRef} className="flex-1 max-w-3xl overflow-y-auto scrollbar-hide">
                    <MobileHeader />

                    {/* Mobile Universes Section */}
                    <div className="lg:hidden px-5 mb-6">
                        <div className="flex items-center gap-2 mb-4">
                            <h2 className="text-2xl font-bold">Universes</h2>
                            <span className="text-gray-600 text-lg">▼</span>
                        </div>

                        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
                            {["#music", "#movies", "#food", "#gaming"].map((tag) => (
                                <div
                                    key={tag}
                                    className="text-gray-400 px-4 py-2.5 rounded-full text-sm font-medium whitespace-nowrap border border-zinc-800 hover:bg-zinc-800 transition"
                                >
                                    {tag}
                                </div>
                            ))}
                        </div>
                    </div>
                    {/* Navigation Arrow and Featured Questions Tag */}
                    <div className="px-5 my-6 flex items-center gap-4">
                        {/* Chevron - Mobile Only */}
                        <button className="p-3 rounded-full text-white hover:bg-zinc-800 border border-zinc-800 transition">
                            <ChevronLeft size={24} strokeWidth={1.5} />
                        </button>

                        {/* Centered #questions tag */}
                        <div className="flex-1 flex justify-center -ml-6">
                            <div className="bg-cyan-400 text-black px-6 py-2.5 rounded-full text-sm font-bold tracking-wide hover:bg-cyan-300 transition cursor-pointer">
                                #questions
                            </div>
                        </div>

                        {/* Spacer to balance the chevron on mobile */}
                        <div className="lg:hidden w-[56px]"></div>
                    </div>

                    {/* Question of the Day */}
                    <div className="px-5 mb-6">
                        <QuestionCard
                            title="What would you choose: a relationship full of adventures or a peaceful one?"
                            date="11/7/2025"
                            commentCount={2652703}
                            onOpenLoginModal={() => setIsLoginModalOpen(true)}
                        />
                    </div>

                    {/* Community Card */}
                    <div className="px-5 mb-6">
                        <CommunityCard onOpenLoginModal={() => setIsLoginModalOpen(true)} />
                    </div>

                    {/* Filter Pills */}
                    <div className="px-5 mb-8 flex gap-3 justify-center">
                        <button
                            onClick={() => setSortBy("best")}
                            className={`px-7 py-2.5 border-glow rounded-full font-semibold text-sm transition tracking-wide ${sortBy === "best"
                                ? "bg-cyan-400 text-black hover:bg-cyan-300"
                                : "bg-zinc-900 text-white border border-zinc-800 hover:bg-zinc-800"
                                }`}
                        >
                            best
                        </button>
                        <button
                            onClick={() => setSortBy("new")}
                            className={`px-7 py-2.5 border-glow rounded-full font-semibold text-sm transition tracking-wide ${sortBy === "new"
                                ? "bg-cyan-400 text-black hover:bg-cyan-300"
                                : "bg-zinc-900 text-white border border-zinc-800 hover:bg-zinc-800"
                                }`}
                        >
                            new
                        </button>
                    </div>

                    {/* Comments Section */}
                    <div className="px-5 mb-6 lg:mb-32 space-y-4">
                        {displayedComments.length === 0 && isLoadingComments ? (
                            <>
                                <CommentPlaceholder />
                                <CommentPlaceholder />
                            </>
                        ) : (
                            <>
                                {displayedComments.map((comment) => (
                                    <CommentCard key={comment.id} {...comment} onOpenLoginModal={() => setIsLoginModalOpen(true)} />
                                ))}
                                {isLoadingComments && (
                                    <>
                                        <CommentPlaceholder />
                                        <CommentPlaceholder />
                                    </>
                                )}
                            </>
                        )}
                    </div>
                </div>

                <RelatedPostsCard
                    ref={questionsContainerRef}
                    questions={displayedQuestions}
                    isLoading={isLoadingQuestions}
                />
            </div>

            {/* Login Modal */}
            <LoginModal isOpen={isLoginModalOpen} onClose={() => setIsLoginModalOpen(false)} />
        </div>
    )
}
