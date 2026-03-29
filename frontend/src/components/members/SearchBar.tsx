"use client";

import { Search } from 'lucide-react';

interface SearchBarProps {
    searchTerm: string;
    onSearchChange: (value: string) => void;
    placeholder?: string;
}

export default function SearchBar({ searchTerm, onSearchChange, placeholder = "Search members..." }: SearchBarProps) {
    return (
        <div className="relative w-full md:w-96 group">
            <Search className="w-5 h-5 text-slate-500 absolute left-4 top-1/2 -translate-y-1/2 group-focus-within:text-indigo-500 transition-colors" />
            <input
                type="text"
                placeholder={placeholder}
                value={searchTerm}
                onChange={(e) => onSearchChange(e.target.value)}
                className="w-full bg-[#0b0c15] border border-[#2d2f45] rounded-2xl py-3 pl-12 pr-4 text-base focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition-all text-white placeholder:text-slate-600"
            />
        </div>
    );
}
