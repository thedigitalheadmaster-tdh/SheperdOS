"use client";

import Link from "next/link";
import { useState } from "react";

export default function MarketingHeader() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <header className="fixed w-full z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-20 items-center">
                    <div className="flex items-center">
                        <Link href="/" className="flex items-center space-x-2">
                            <div className="w-10 h-10 bg-[#002147] rounded-lg flex items-center justify-center">
                                <span className="text-[#D4AF37] font-bold text-xl">S</span>
                            </div>
                            <span className="text-2xl font-bold text-[#002147] tracking-tight">
                                Shepherd<span className="text-[#D4AF37]">OS</span>
                            </span>
                        </Link>
                    </div>

                    {/* Desktop Nav */}
                    <nav className="hidden md:flex items-center space-x-8">
                        <Link href="/features" className="text-slate-600 hover:text-[#002147] font-medium transition-colors">Features</Link>
                        <Link href="/pricing" className="text-slate-600 hover:text-[#002147] font-medium transition-colors">Pricing</Link>
                        <Link href="/security" className="text-slate-600 hover:text-[#002147] font-medium transition-colors">Security</Link>
                        <Link href="/about" className="text-slate-600 hover:text-[#002147] font-medium transition-colors">About</Link>
                        <Link href="/login" className="text-[#002147] font-semibold hover:opacity-80 transition-opacity">Login</Link>
                        <Link
                            href="/register"
                            className="bg-[#002147] text-white px-6 py-2.5 rounded-full font-semibold hover:bg-slate-800 transition-all shadow-lg shadow-slate-200"
                        >
                            Start Free Trial
                        </Link>
                    </nav>

                    {/* Mobile menu button */}
                    <div className="md:hidden flex items-center">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="text-[#002147] hover:text-[#D4AF37] transition-colors"
                        >
                            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                {isOpen ? (
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                ) : (
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                                )}
                            </svg>
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Nav */}
            {isOpen && (
                <div className="md:hidden bg-white border-b border-gray-100 animate-in slide-in-from-top duration-300">
                    <div className="px-4 pt-2 pb-6 space-y-1 sm:px-3">
                        <Link href="/features" className="block px-3 py-3 text-slate-600 font-medium border-b border-gray-50">Features</Link>
                        <Link href="/pricing" className="block px-3 py-3 text-slate-600 font-medium border-b border-gray-50">Pricing</Link>
                        <Link href="/security" className="block px-3 py-3 text-slate-600 font-medium border-b border-gray-50">Security</Link>
                        <Link href="/about" className="block px-3 py-3 text-slate-600 font-medium">About</Link>
                        <div className="pt-4 flex flex-col space-y-3">
                            <Link href="/login" className="block w-full text-center px-4 py-3 text-[#002147] font-semibold bg-gray-50 rounded-xl">Login</Link>
                            <Link href="/register" className="block w-full text-center px-4 py-3 bg-[#002147] text-white font-semibold rounded-xl">Start Free Trial</Link>
                        </div>
                    </div>
                </div>
            )}
        </header>
    );
}
