export default function RelatedPostPlaceholder() {
    return (
        <div className="bg-zinc-950 rounded-xl p-4 border border-zinc-800 animate-pulse">
            <div className="text-xs bg-zinc-800 rounded w-32 h-3 mb-2"></div>
            <div className="space-y-2 mb-3">
                <div className="h-3 bg-zinc-800 rounded w-full"></div>
                <div className="h-3 bg-zinc-800 rounded w-5/6"></div>
            </div>
            <div className="flex items-center justify-between text-xs mb-3">
                <div className="h-3 bg-zinc-800 rounded w-16"></div>
            </div>
            <div className="flex items-center gap-4">
                <div className="h-3 bg-zinc-800 rounded w-12"></div>
                <div className="h-3 bg-zinc-800 rounded w-12"></div>
            </div>
        </div>
    )
}
