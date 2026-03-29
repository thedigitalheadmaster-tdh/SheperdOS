"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { CURRENT_USER } from '@/data/mockData';
import { Mail, Lock, LogIn, ShieldCheck, Building2 } from 'lucide-react';
import apiClient from '@/lib/api-client';

export default function LoginPage() {
    const { login } = useAuth();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const [error, setError] = useState('');
    const [churchId, setChurchId] = useState(''); // Added churchId field

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        try {
            const response = await apiClient.post('/auth/login', {
                email,
                password,
                churchId
            });
            const { access_token, user } = response.data;
            login(access_token, user);
        } catch (err: any) {
            setError(err.response?.data?.message || 'Login failed');
        }
    };

    return (
        <div className="min-h-screen bg-[#0b0c15] flex items-center justify-center p-6 relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-600/20 rounded-full blur-[120px]" />
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-[120px]" />

            <div className="w-full max-w-md bg-[#151623]/80 backdrop-blur-xl border border-[#2d2f45] rounded-[2.5rem] p-10 shadow-2xl relative z-10 animate-in fade-in zoom-in-95 duration-500">
                <div className="flex flex-col items-center mb-10 text-center">
                    <div className="w-16 h-16 bg-indigo-600 rounded-[1.5rem] flex items-center justify-center shadow-2xl shadow-indigo-600/40 mb-6 group hover:scale-110 transition-transform cursor-pointer">
                        <span className="text-white font-extrabold text-3xl">S</span>
                    </div>
                    <h1 className="text-3xl font-bold tracking-tight text-white mb-2">Welcome Back</h1>
                    <p className="text-slate-400 text-sm">Sign in to manage your ministry</p>
                </div>

                {error && (
                    <div className="mb-6 p-4 bg-rose-500/10 border border-rose-500/20 rounded-2xl text-rose-400 text-sm text-center">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="space-y-2">
                        <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-4">Church ID</label>
                        <div className="relative group">
                            <Building2 className="w-5 h-5 text-slate-500 absolute left-4 top-1/2 -translate-y-1/2 group-focus-within:text-indigo-500 transition-colors" />
                            <input
                                type="text"
                                value={churchId}
                                onChange={(e) => setChurchId(e.target.value)}
                                placeholder="Church UUID"
                                className="w-full bg-[#0b0c15] border border-[#2d2f45] rounded-2xl py-4 pl-12 pr-4 text-sm focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all text-white placeholder:text-slate-600"
                                required
                            />
                        </div>
                    </div>
                    <div className="space-y-2">
                        <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-4">Email Address</label>
                        <div className="relative group">
                            <Mail className="w-5 h-5 text-slate-500 absolute left-4 top-1/2 -translate-y-1/2 group-focus-within:text-indigo-500 transition-colors" />
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="pastor@church.com"
                                className="w-full bg-[#0b0c15] border border-[#2d2f45] rounded-2xl py-4 pl-12 pr-4 text-sm focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all text-white placeholder:text-slate-600"
                                required
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-4">Password</label>
                        <div className="relative group">
                            <Lock className="w-5 h-5 text-slate-500 absolute left-4 top-1/2 -translate-y-1/2 group-focus-within:text-indigo-500 transition-colors" />
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="••••••••"
                                className="w-full bg-[#0b0c15] border border-[#2d2f45] rounded-2xl py-4 pl-12 pr-4 text-sm focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all text-white placeholder:text-slate-600"
                                required
                            />
                        </div>
                    </div>

                    <div className="flex items-center justify-between px-2">
                        <label className="flex items-center gap-2 cursor-pointer group">
                            <input type="checkbox" className="w-4 h-4 rounded border-[#2d2f45] bg-[#0b0c15] text-indigo-600 focus:ring-indigo-500 focus:ring-offset-[#151623]" />
                            <span className="text-xs text-slate-400 group-hover:text-slate-300 transition-colors">Remember me</span>
                        </label>
                        <a href="#" className="text-xs font-bold text-indigo-400 hover:text-indigo-300 transition-colors">Forgot Password?</a>
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-indigo-600 hover:bg-indigo-500 text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-3 shadow-xl shadow-indigo-600/20 active:scale-[0.98] transition-all"
                    >
                        <LogIn className="w-5 h-5" />
                        Sign In
                    </button>
                </form>

                <p className="text-center text-sm text-slate-500 mt-6">
                    Don't have an account?{' '}
                    <Link href="/register" className="text-indigo-400 font-bold hover:text-indigo-300 transition-colors">
                        Register
                    </Link>
                </p>

                <div className="mt-10 pt-10 border-t border-[#2d2f45] flex items-center justify-center gap-2 text-xs text-slate-500">
                    <ShieldCheck className="w-4 h-4 text-indigo-400" />
                    <span>Secure, end-to-end encrypted connection</span>
                </div>
            </div>
        </div>
    );
}
