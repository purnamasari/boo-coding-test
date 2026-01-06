interface Universe {
    name: string
    souls: string
}

interface UniversesProps {
    universes: Universe[]
}

export default function Universes({ universes }: UniversesProps) {
    return (
        <div className="hidden lg:flex lg:w-64 flex-col p-6 my-4 border-glow rounded-3xl overflow-y-auto scrollbar-hide">
            <h3 className="text-lg font-bold mb-4">Universes</h3>
            <div className="space-y-3">
                {universes.map((universe) => (
                    <div
                        key={universe.name}
                        className="flex items-center justify-between p-2 rounded cursor-pointer transition"
                    >
                        <span className="text-sm font-medium text-gray-300">{universe.name}</span>
                        <span className="text-xs text-gray-600">{universe.souls} souls</span>
                    </div>
                ))}
            </div>
        </div>
    )
}