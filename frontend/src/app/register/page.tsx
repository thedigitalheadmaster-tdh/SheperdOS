"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { Mail, Lock, User, Building2, ArrowRight, ShieldCheck, CheckCircle2 } from 'lucide-react';
import apiClient from '@/lib/api-client';

export default function RegisterPage() {
    const [formData, setFormData] = useState({
        churchName: '',
        name: '',
        email: '',
        password: '',
    });
    const [error, setError] = useState('');
    const [success, setSuccess] = useState<{ churchId: string } | null>(null);
    const [isLoading, setIsLoading] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);

        try {
            const response = await apiClient.post('/auth/register', formData);
            setSuccess({ churchId: response.data.church.id });
        } catch (err: any) {
            setError(err.response?.data?.message || 'Registration failed. Please try again.');
        } finally {
            setIsLoading(false);
        }
    };

    if (success) {
        return (
            <div className="min-h-screen bg-[#0b0c15] flex items-center justify-center p-6 relative overflow-hidden">
                <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-600/20 rounded-full blur-[120px]" />
                <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-[120px]" />

                <div className="w-full max-w-md bg-[#151623]/80 backdrop-blur-xl border border-[#2d2f45] rounded-[2.5rem] p-10 shadow-2xl relative z-10 text-center animate-in fade-in zoom-in-95 duration-500">
                    <div className="w-20 h-20 bg-emerald-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                        <CheckCircle2 className="w-10 h-10 text-emerald-500" />
                    </div>
                    <h1 className="text-3xl font-bold text-white mb-4">Registration Successful!</h1>
                    <p className="text-slate-400 mb-8">Your ministry instance has been created. Please save your Church ID, as you will need it to log in.</p>

                    <div className="bg-[#0b0c15] border border-[#2d2f45] rounded-2xl p-6 mb-8">
                        <span className="text-xs font-bold text-slate-500 uppercase tracking-widest block mb-2">Your Church ID</span>
                        <code className="text-indigo-400 font-mono text-sm break-all">{success.churchId}</code>
                    </div>

                    <Link
                        href="/login"
                        className="w-full bg-indigo-600 hover:bg-indigo-500 text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-3 shadow-xl shadow-indigo-600/20 transition-all active:scale-[0.98]"
                    >
                        Go to Login
                        <ArrowRight className="w-5 h-5" />
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#0b0c15] flex items-center justify-center p-6 relative overflow-hidden">
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-600/20 rounded-full blur-[120px]" />
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-[120px]" />

            <div className="w-full max-w-lg bg-[#151623]/80 backdrop-blur-xl border border-[#2d2f45] rounded-[2.5rem] p-10 shadow-2xl relative z-10 animate-in fade-in zoom-in-95 duration-500">
                <div className="flex flex-col items-center mb-10 text-center">
                    <div className="w-16 h-16 bg-indigo-600 rounded-[1.5rem] flex items-center justify-center shadow-2xl shadow-indigo-600/40 mb-6 transition-transform hover:scale-110 cursor-pointer">
                        <span className="text-white font-extrabold text-3xl">S</span>
                    </div>
                    <h1 className="text-3xl font-bold tracking-tight text-white mb-2">Create Your Account</h1>
                    <p className="text-slate-400 text-sm">Join ShepherdOS and power your ministry</p>
                </div>

                {error && (
                    <div className="mb-6 p-4 bg-rose-500/10 border border-rose-500/20 rounded-2xl text-rose-400 text-sm text-center">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid grid-cols-1 gap-5">
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-4">Church Name</label>
                            <div className="relative group">
                                <Building2 className="w-5 h-5 text-slate-500 absolute left-4 top-1/2 -translate-y-1/2 group-focus-within:text-indigo-500 transition-colors" />
                                <input
                                    type="text"
                                    name="churchName"
                                    value={formData.churchName}
                                    onChange={handleChange}
                                    placeholder="Grace Community Church"
                                    className="w-full bg-[#0b0c15] border border-[#2d2f45] rounded-2xl py-4 pl-12 pr-4 text-sm focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all text-white placeholder:text-slate-600"
                                    required
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-4">Your Name</label>
                            <div className="relative group">
                                <User className="w-5 h-5 text-slate-500 absolute left-4 top-1/2 -translate-y-1/2 group-focus-within:text-indigo-500 transition-colors" />
                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    placeholder="Pastor John Doe"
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
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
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
                                    name="password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    placeholder="••••••••"
                                    className="w-full bg-[#0b0c15] border border-[#2d2f45] rounded-2xl py-4 pl-12 pr-4 text-sm focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all text-white placeholder:text-slate-600"
                                    required
                                    minLength={6}
                                />
                            </div>
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={isLoading}
                        className="w-full bg-indigo-600 hover:bg-indigo-500 disabled:bg-indigo-600/50 text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-3 shadow-xl shadow-indigo-600/20 active:scale-[0.98] transition-all mt-4"
                    >
                        {isLoading ? 'Creating Account...' : 'Register Ministry'}
                        {!isLoading && <ArrowRight className="w-5 h-5" />}
                    </button>

                    <p className="text-center text-sm text-slate-500 mt-6">
                        Already have an account?{' '}
                        <Link href="/login" className="text-indigo-400 font-bold hover:text-indigo-300 transition-colors">
                            Sign In
                        </Link>
                    </p>
                </form>

                <div className="mt-10 pt-8 border-t border-[#2d2f45] flex items-center justify-center gap-2 text-xs text-slate-500">
                    <ShieldCheck className="w-4 h-4 text-indigo-400" />
                    <span>Secure multi-tenant architecture</span>
                </div>
            </div>
        </div>
    );
}
