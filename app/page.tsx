import { Play, Download, GitFork, Star } from "lucide-react";
import Link from "next/link";

export default function Home() {
    const dummyPresets = [
        { id: "1", name: "Cyberpunk Bass", plugin: "Vital", author: "NeonSynth", stars: 342, forks: 12 },
        { id: "2", name: "Ethereal Pad", plugin: "Serum", author: "CloudMaker", stars: 890, forks: 45 },
        { id: "3", name: "Lo-Fi Keys", plugin: "Arturia Analog Lab", author: "ChillVibes", stars: 124, forks: 8 },
        { id: "4", name: "Tech House Pluck", plugin: "Sylenth1", author: "GrooveMaster", stars: 56, forks: 2 },
    ];

    return (
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="text-center mb-16">
                <h1 className="text-5xl font-extrabold tracking-tight mb-4">
                    Discover Your Next <span className="text-blue-500">Signature Sound</span>
                </h1>
                <p className="text-xl text-gray-400 max-w-2xl mx-auto">
                    The open source registry for synthesizer presets. Share, fork, and integrate instantly into Muing AI.
                </p>
            </div>

            <div className="flex justify-between items-end mb-6 border-b border-white/10 pb-4">
                <h2 className="text-2xl font-bold">Trending Repositories</h2>
                <div className="flex gap-2">
                    <button className="text-sm bg-white/5 hover:bg-white/10 px-3 py-1 rounded-md transition">All Plugins</button>
                    <button className="text-sm bg-white/5 hover:bg-white/10 px-3 py-1 rounded-md transition">Vital</button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
                {dummyPresets.map((preset) => (
                    <div key={preset.id} className="bg-[#111] border border-white/10 rounded-xl p-5 hover:border-blue-500/50 transition duration-300 group">
                        <div className="flex justify-between items-start mb-4">
                            <div>
                                <Link href={`/preset/${preset.id}`} className="text-xl font-bold text-blue-400 hover:underline flex items-center gap-2">
                                    {preset.author} / {preset.name}
                                </Link>
                                <div className="text-sm text-gray-400 mt-1 flex items-center gap-2">
                                    <span className="px-2 py-0.5 bg-white/5 rounded-full text-xs border border-white/10">{preset.plugin}</span>
                                    <span>Updated 2 days ago</span>
                                </div>
                            </div>
                            <button className="w-10 h-10 rounded-full bg-blue-600/20 text-blue-500 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition">
                                <Play className="w-4 h-4" />
                            </button>
                        </div>

                        <p className="text-gray-300 text-sm mb-4 line-clamp-2">
                            A heavily distorted, wide bass patch perfect for mid-tempo cyberpunk tracks. Uses macro 1 for filter cutoff and macro 2 for FM amount.
                        </p>

                        <div className="flex items-center gap-4 text-sm text-gray-500">
                            <div className="flex items-center gap-1 hover:text-yellow-400 transition cursor-pointer">
                                <Star className="w-4 h-4" /> {preset.stars}
                            </div>
                            <div className="flex items-center gap-1 hover:text-white transition cursor-pointer">
                                <GitFork className="w-4 h-4" /> {preset.forks}
                            </div>
                            <div className="flex items-center gap-1 hover:text-white transition cursor-pointer ml-auto">
                                <Download className="w-4 h-4" /> Download
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </main>
    );
}
