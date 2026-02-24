import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
    title: "VSTbook - The GitHub for VSTs",
    description: "Discover, share, and fork high-quality synthesizer presets.",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" className="dark">
            <body className={`${inter.className} min-h-screen bg-[#0a0a0a] text-white antialiased`}>
                <nav className="border-b border-white/10 bg-black/50 backdrop-blur-md sticky top-0 z-50">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="flex items-center justify-between h-16">
                            <div className="flex items-center">
                                <span className="text-xl font-bold bg-gradient-to-r from-blue-400 to-indigo-500 bg-clip-text text-transparent">
                                    VSTbook
                                </span>
                            </div>
                            <div className="flex gap-4">
                                <a href="#" className="text-sm text-gray-300 hover:text-white transition">Explore</a>
                                <a href="#" className="text-sm text-gray-300 hover:text-white transition">Trending</a>
                                <button className="text-sm bg-blue-600 hover:bg-blue-700 px-3 py-1.5 rounded-md font-medium transition">
                                    Upload Preset
                                </button>
                            </div>
                        </div>
                    </div>
                </nav>
                {children}
            </body>
        </html>
    );
}
