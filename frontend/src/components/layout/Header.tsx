"use client";

import { Bell, Search, User } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

interface HeaderProps {
    title: string;
}

export default function Header({ title }: HeaderProps) {
    const { user } = useAuth();

    return (
        <header className="h-20 border-b border-[#2d2f45] flex items-center justify-between px-8 bg-[#0b0c15]/80 backdrop-blur-md sticky top-0 z-40">
            <h2 className="text-2xl font-bold bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">
                {title}
            </h2>

            <div className="flex items-center gap-6">
                <div className="relative group">
                    <Search className="w-5 h-5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 group-focus-within:text-indigo-400 transition-colors" />
                    <input
                        type="text"
                        placeholder="Search..."
                        className="bg-[#151623] border border-[#2d2f45] rounded-full py-2 pl-10 pr-4 w-64 text-sm focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all"
                    />
                </div>

                <button className="relative p-2 text-slate-400 hover:text-white transition-colors">
                    <Bell className="w-6 h-6" />
                    <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-indigo-500 rounded-full border-2 border-[#0b0c15]"></span>
                </button>

                <div className="h-8 w-[1px] bg-[#2d2f45]"></div>

                <div className="flex items-center gap-3 p-1 pl-2 bg-[#151623] rounded-full border border-[#2d2f45]">
                    <span className="text-sm font-medium text-slate-300 hidden sm:block">
                        {user?.churchName || "Grace Community"}
                    </span>
                    <div className="w-8 h-8 rounded-full bg-indigo-600 flex items-center justify-center">
                        <User className="w-4 h-4 text-white" />
                    </div>
                </div>
            </div>
        </header>
    );
}
