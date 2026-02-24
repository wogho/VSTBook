"use client";

import { Star, GitFork, Download, Play, MessageSquare, Tag, Terminal, KeyRound } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { createClient } from '@supabase/supabase-js';
import { secureHandoff } from '@muing/auth';
// import WaveSurfer from 'wavesurfer.js'; // Will be integrated perfectly in Week 3 (Audio Engine)

// Initialize a dummy supabase client for the Hand-off demonstration
const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://dummy.supabase.co',
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'dummy_key'
);

export default function PresetDetail({ params }: { params: Promise<{ id: string }> }) {
    const waveformRef = useRef<HTMLDivElement>(null);
    const [isHandingOff, setIsHandingOff] = useState(false);

    const handleHandoff = async () => {
        try {
            setIsHandingOff(true);
            const { id } = await params;
            // Generate a 5-minute TTL Handoff token and open Muing AI
            // In a real flow, the user's actual auth session ID is used.
            const dummyUserId = "00000000-0000-0000-0000-000000000000";
            await secureHandoff(supabase, dummyUserId, 'muing-ai', { preset_id: id });
        } catch (err) {
            console.error(err);
            alert("Handoff failed: Check Supabase Migration 005 and environment vars.");
        } finally {
            setIsHandingOff(false);
        }
    };

    useEffect(() => {
        // WaveSurfer initialization will go here in Week 3
        // const wavesurfer = WaveSurfer.create({ ... })
    }, []);

    return (
        <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {/* Header Repo Style */}
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 pb-6 border-b border-white/10 gap-4">
                <div>
                    <div className="flex items-center gap-2 text-2xl mb-2">
                        <Terminal className="text-gray-400 w-6 h-6" />
                        <Link href="#" className="font-semibold text-blue-400 hover:underline">
                            NeonSynth
                        </Link>
                        <span className="text-gray-500">/</span>
                        <span className="font-bold">Cyberpunk Bass</span>
                        <span className="ml-3 px-2 py-0.5 text-xs font-medium border border-gray-600 text-gray-400 rounded-full">
                            Public
                        </span>
                    </div>
                    <p className="text-gray-400 text-sm">
                        A heavily distorted, wide bass patch perfect for mid-tempo cyberpunk and darksynth.
                    </p>
                </div>

                {/* GitHub-style Action Buttons */}
                <div className="flex items-center gap-3">
                    <button className="flex items-center gap-2 px-3 py-1.5 bg-white/5 border border-white/10 hover:bg-white/10 rounded-md text-sm font-medium transition">
                        <Star className="w-4 h-4" />
                        <span className="hidden sm:inline">Star</span>
                        <span className="bg-white/10 px-2 py-0.5 rounded-full text-xs">342</span>
                    </button>

                    <button className="flex items-center gap-2 px-3 py-1.5 bg-white/5 border border-white/10 hover:bg-white/10 rounded-md text-sm font-medium transition">
                        <GitFork className="w-4 h-4" />
                        <span className="hidden sm:inline">Fork</span>
                        <span className="bg-white/10 px-2 py-0.5 rounded-full text-xs">12</span>
                    </button>

                    <button className="flex items-center gap-2 px-3 py-1.5 bg-white/5 border border-white/10 hover:bg-white/10 rounded-md text-sm font-medium transition">
                        <Download className="w-4 h-4" />
                        <span className="hidden sm:inline">Download</span>
                    </button>

                    {/* Handoff Trigger Button */}
                    <button
                        disabled={isHandingOff}
                        className="flex items-center gap-2 px-4 py-1.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white rounded-md text-sm font-bold shadow-lg shadow-blue-500/20 transition-all border border-blue-400/30 ml-2 disabled:opacity-50"
                        onClick={handleHandoff}
                    >
                        {isHandingOff ? "Redirecting..." : "🎵 Use in Muing AI"}
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                {/* Main Content Area */}
                <div className="lg:col-span-3 space-y-6">

                    {/* Audio Player Card */}
                    <div className="bg-[#111] border border-white/10 rounded-xl overflow-hidden">
                        <div className="bg-[#1a1a1a] border-b border-white/10 px-4 py-3 flex items-center justify-between">
                            <span className="font-semibold text-sm flex items-center gap-2">
                                <Play className="w-4 h-4 text-blue-400" /> Audio Preview
                            </span>
                            <span className="text-xs text-gray-500">demo_render.mp3</span>
                        </div>
                        <div className="p-6">
                            <div className="flex items-center gap-4">
                                <button className="h-14 w-14 flex items-center justify-center rounded-full bg-blue-600 hover:bg-blue-500 text-white transition shrink-0">
                                    <Play className="w-6 h-6 ml-1" />
                                </button>
                                <div
                                    className="flex-grow h-16 bg-white/5 rounded-md relative overflow-hidden"
                                    ref={waveformRef}
                                >
                                    {/* Placeholder for WaveSurfer */}
                                    <div className="absolute inset-0 flex items-center justify-center text-gray-600 text-sm">
                                        Waveform visualization loading...
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* README / Description Area */}
                    <div className="bg-[#111] border border-white/10 rounded-xl overflow-hidden">
                        <div className="bg-[#1a1a1a] border-b border-white/10 px-4 py-3">
                            <span className="font-semibold text-sm">README.md</span>
                        </div>
                        <div className="p-8 prose prose-invert max-w-none">
                            <h2 className="text-2xl font-bold border-b border-white/10 pb-2 mb-4">Cyberpunk Bass (Vital)</h2>
                            <p>This is a heavy bass preset designed for Cyberpunk and Darksynth genres. It uses intense FM synthesis and a custom wavetable for added grit.</p>

                            <h3 className="text-xl font-semibold mt-6 mb-3">Macro Bindings</h3>
                            <ul className="list-disc pl-5 opacity-80 space-y-2">
                                <li><strong>Macro 1 (Cutoff):</strong> Controls the lowpass filter cutoff. Keep low for dark intro, crank up for the drop.</li>
                                <li><strong>Macro 2 (FM Amount):</strong> Adds harmonic distortion.</li>
                                <li><strong>Macro 3 (Wavetable Pos):</strong> Sweeps through the gritty spectrum.</li>
                            </ul>
                        </div>
                    </div>

                    {/* Comments Section */}
                    <div className="border border-white/10 rounded-xl p-6 bg-[#0a0a0a]">
                        <h3 className="font-semibold flex items-center gap-2 mb-6 text-lg">
                            <MessageSquare className="w-5 h-5 text-gray-400" />
                            Community Discussion (2)
                        </h3>

                        <div className="space-y-6">
                            <div className="flex gap-4">
                                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-indigo-500 flex-shrink-0" />
                                <div className="flex-1 bg-[#111] border border-white/10 rounded-lg p-4">
                                    <div className="flex items-center gap-2 mb-2">
                                        <span className="font-semibold">SynthWaveGuy</span>
                                        <span className="text-xs text-gray-500">2 days ago</span>
                                    </div>
                                    <p className="text-gray-300 text-sm">Incredible bass! Fits perfectly into my new track without any EQing needed.</p>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>

                {/* Sidebar Info */}
                <div className="space-y-6">
                    <div>
                        <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-widest mb-3">About</h3>
                        <p className="text-sm text-gray-300 mb-4">
                            Vital preset for dark electronic music.
                        </p>
                        <div className="space-y-3 text-sm text-gray-300">
                            <div className="flex items-center gap-2">
                                <KeyRound className="w-4 h-4 text-gray-400" />
                                License: <span className="text-blue-400">CC BY 4.0</span>
                            </div>
                        </div>
                    </div>

                    <div className="border-t border-white/10 pt-6">
                        <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-widest mb-3 flex items-center gap-2">
                            <Tag className="w-4 h-4" /> Tags
                        </h3>
                        <div className="flex flex-wrap gap-2">
                            <span className="px-3 py-1 bg-blue-500/10 text-blue-400 rounded-full text-xs font-medium">vital</span>
                            <span className="px-3 py-1 bg-white/5 rounded-full text-xs font-medium">bass</span>
                            <span className="px-3 py-1 bg-white/5 rounded-full text-xs font-medium">cyberpunk</span>
                            <span className="px-3 py-1 bg-white/5 rounded-full text-xs font-medium">darksynth</span>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}
