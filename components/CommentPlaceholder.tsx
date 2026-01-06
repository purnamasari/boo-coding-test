export default function CommentPlaceholder() {
    return (
        <div className="bg-zinc-950 rounded-xl p-4 border border-zinc-800 animate-pulse">
            {/* Header */}
            <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-zinc-800 rounded-full"></div>
                <div className="flex-1">
                    <div className="h-4 bg-zinc-800 rounded w-24 mb-2"></div>
                    <div className="h-3 bg-zinc-800 rounded w-32"></div>
                </div>
            </div>

            {/* Content */}
            <div className="space-y-2 mb-4">
                <div className="h-3 bg-zinc-800 rounded w-full"></div>
                <div className="h-3 bg-zinc-800 rounded w-4/5"></div>
            </div>

            {/* Footer */}
            <div className="flex items-center gap-4">
                <div className="h-3 bg-zinc-800 rounded w-12"></div>
                <div className="h-3 bg-zinc-800 rounded w-12"></div>
            </div>
        </div>
    )
}
