"use client";

import React, { useState } from 'react';
import { DONATIONS, MEMBERS } from '@/data/mockData';
import { Wallet, Plus, Search, Filter, ArrowUpRight, ArrowDownLeft, Clock } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function GivingPage() {
    const [donations, setDonations] = useState(DONATIONS);
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const [newDonation, setNewDonation] = useState({
        member_id: '',
        amount: '',
        category: 'Tithe',
        payment_method: 'EFT',
        donation_date: new Date().toISOString().split('T')[0]
    });

    const totalMonth = donations.reduce((acc, curr) => acc + Number(curr.amount), 0);

    const handleAddDonation = (e: React.FormEvent) => {
        e.preventDefault();
        const record = {
            id: crypto.randomUUID(),
            church_id: "c1b2c3d4-e5f6-4a5b-8c9d-0e1f2a3b4c5d",
            ...newDonation,
            amount: parseFloat(newDonation.amount),
            recorded_by: "u1b2c3d4-e5f6-4a5b-8c9d-0e1f2a3b4c5d",
            created_at: new Date().toISOString()
        };

        setDonations([...donations, record] as any);
        setIsAddModalOpen(false);
        setNewDonation({
            member_id: '',
            amount: '',
            category: 'Tithe',
            payment_method: 'EFT',
            donation_date: new Date().toISOString().split('T')[0]
        });
    };

    return (
        <div className="max-w-7xl mx-auto space-y-8 animate-in fade-in duration-700">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-white tracking-tight">Finances & Giving</h1>
                    <p className="text-slate-500 text-sm mt-1">Monitor donations and financial growth</p>
                </div>
                <button
                    onClick={() => setIsAddModalOpen(true)}
                    className="bg-indigo-600 hover:bg-indigo-500 text-white px-8 py-4 rounded-2xl font-bold flex items-center gap-2 shadow-xl shadow-indigo-600/20 transition-all active:scale-95"
                >
                    <Plus className="w-5 h-5" />
                    <span>Record Giving</span>
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-[#151623] border border-[#2d2f45] rounded-[2rem] p-8 relative overflow-hidden group">
                    <div className="relative z-10">
                        <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-4">Total Giving (This Month)</p>
                        <div className="flex items-baseline gap-2">
                            <span className="text-4xl font-black text-white tracking-tighter">R{totalMonth.toLocaleString()}</span>
                            <span className="text-emerald-500 text-sm font-bold flex items-center gap-1">
                                <ArrowUpRight className="w-4 h-4" />
                                12.5%
                            </span>
                        </div>
                        <p className="text-xs text-slate-600 mt-4 font-medium">Updated 2 minutes ago</p>
                    </div>
                    <Wallet className="absolute -bottom-6 -right-6 w-32 h-32 text-indigo-500/5 group-hover:text-indigo-500/10 transition-colors" />
                </div>

                <div className="bg-[#151623] border border-[#2d2f45] rounded-[2rem] p-8 relative overflow-hidden group md:col-span-2">
                    <div className="flex justify-between items-start mb-6">
                        <h3 className="text-lg font-bold text-white">Giving Trend</h3>
                        <div className="flex gap-2">
                            <div className="w-3 h-3 rounded-full bg-indigo-500" />
                            <span className="text-[10px] font-bold text-slate-500 uppercase">Tithe</span>
                            <div className="w-3 h-3 rounded-full bg-pink-500 ml-4" />
                            <span className="text-[10px] font-bold text-slate-500 uppercase">Offering</span>
                        </div>
                    </div>
                    <div className="h-24 flex items-end gap-2 px-2">
                        {[40, 65, 30, 85, 45, 90, 55, 75, 60, 95, 40, 80].map((h, i) => (
                            <div key={i} className="flex-1 space-y-1">
                                <div className="bg-slate-800 rounded-lg w-full h-full relative overflow-hidden">
                                    <div className="absolute bottom-0 w-full bg-indigo-500 transition-all duration-1000" style={{ height: `${h}%` }} />
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="flex justify-between mt-4 px-2">
                        {['Jan', 'Mar', 'May', 'Jul', 'Sep', 'Nov'].map(m => (
                            <span key={m} className="text-[10px] font-bold text-slate-700 uppercase">{m}</span>
                        ))}
                    </div>
                </div>
            </div>

            <div className="bg-[#151623] border border-[#2d2f45] rounded-[2.5rem] overflow-hidden shadow-2xl">
                <div className="p-8 border-b border-[#2d2f45] flex flex-col md:flex-row justify-between items-center gap-4">
                    <div className="flex items-center gap-4 w-full md:w-auto">
                        <div className="relative group w-full md:w-80">
                            <Search className="w-4 h-4 text-slate-500 absolute left-4 top-1/2 -translate-y-1/2 group-focus-within:text-indigo-500 transition-colors" />
                            <input
                                type="text"
                                placeholder="Search transactions..."
                                className="w-full bg-[#0b0c15] border border-[#2d2f45] rounded-2xl py-3 pl-10 pr-4 text-xs focus:outline-none focus:border-indigo-500 transition-all text-white"
                            />
                        </div>
                    </div>
                    <div className="flex items-center gap-3">
                        <button className="bg-slate-800 hover:bg-slate-700 text-slate-300 p-3 rounded-xl transition-all">
                            <Filter className="w-5 h-5" />
                        </button>
                        <button className="bg-slate-800 hover:bg-slate-700 text-slate-300 px-5 py-3 rounded-xl text-xs font-bold transition-all">
                            Export CSV
                        </button>
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr className="bg-slate-800/10">
                                <th className="px-8 py-5 text-left text-[10px] font-black text-slate-500 uppercase tracking-widest">Transaction Info</th>
                                <th className="px-8 py-5 text-left text-[10px] font-black text-slate-500 uppercase tracking-widest">Category</th>
                                <th className="px-8 py-5 text-left text-[10px] font-black text-slate-500 uppercase tracking-widest">Method</th>
                                <th className="px-8 py-5 text-left text-[10px] font-black text-slate-500 uppercase tracking-widest">Amount</th>
                                <th className="px-8 py-5 text-right text-[10px] font-black text-slate-500 uppercase tracking-widest">Status</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-[#2d2f45]">
                            {donations.map((record: any) => {
                                const member = MEMBERS.find(m => m.id === record.member_id);
                                return (
                                    <tr key={record.id} className="hover:bg-slate-800/30 transition-colors group">
                                        <td className="px-8 py-6">
                                            <div className="flex items-center gap-4">
                                                <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center">
                                                    <Clock className="w-5 h-5 text-slate-500" />
                                                </div>
                                                <div>
                                                    <p className="text-sm font-bold text-white group-hover:text-indigo-400 transition-colors">
                                                        {member ? `${member.first_name} ${member.last_name}` : 'General Donation'}
                                                    </p>
                                                    <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">{new Date(record.donation_date).toLocaleDateString()}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-8 py-6">
                                            <span className={cn(
                                                "px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border",
                                                record.category === 'Tithe'
                                                    ? "bg-indigo-500/10 text-indigo-400 border-indigo-500/20"
                                                    : "bg-pink-500/10 text-pink-400 border-pink-500/20"
                                            )}>
                                                {record.category}
                                            </span>
                                        </td>
                                        <td className="px-8 py-6">
                                            <span className="text-xs font-medium text-slate-400">{record.payment_method}</span>
                                        </td>
                                        <td className="px-8 py-6">
                                            <p className="text-lg font-black text-white tracking-tighter">R{record.amount.toLocaleString()}</p>
                                        </td>
                                        <td className="px-8 py-6 text-right">
                                            <span className="text-xs font-bold text-emerald-500 bg-emerald-500/10 px-3 py-1 rounded-lg">Verified</span>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Record Donation Modal */}
            {isAddModalOpen && (
                <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[100] flex items-center justify-center p-6 animate-in fade-in duration-300">
                    <div className="bg-[#151623] border border-[#2d2f45] w-full max-w-lg rounded-[2.5rem] p-10 shadow-2xl animate-in zoom-in-95 duration-300">
                        <h2 className="text-2xl font-bold text-white mb-8">Record Giving</h2>
                        <form onSubmit={handleAddDonation} className="space-y-6">
                            <div className="space-y-2">
                                <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-4">Select Member</label>
                                <select
                                    value={newDonation.member_id}
                                    onChange={(e) => setNewDonation({ ...newDonation, member_id: e.target.value })}
                                    className="w-full bg-[#0b0c15] border border-[#2d2f45] rounded-2xl py-4 px-6 text-sm focus:outline-none focus:border-indigo-500 transition-all text-white appearance-none"
                                    required
                                >
                                    <option value="">Select Member...</option>
                                    {MEMBERS.map(m => (
                                        <option key={m.id} value={m.id}>{m.first_name} {m.last_name}</option>
                                    ))}
                                </select>
                            </div>

                            <div className="space-y-2">
                                <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-4">Amount (ZAR)</label>
                                <div className="relative group">
                                    <span className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-500 font-bold">R</span>
                                    <input
                                        type="number"
                                        step="0.01"
                                        value={newDonation.amount}
                                        onChange={(e) => setNewDonation({ ...newDonation, amount: e.target.value })}
                                        className="w-full bg-[#0b0c15] border border-[#2d2f45] rounded-2xl py-4 pl-10 pr-6 text-xl font-black focus:outline-none focus:border-indigo-500 transition-all text-white"
                                        placeholder="0.00"
                                        required
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-4">Category</label>
                                    <select
                                        value={newDonation.category}
                                        onChange={(e) => setNewDonation({ ...newDonation, category: e.target.value })}
                                        className="w-full bg-[#0b0c15] border border-[#2d2f45] rounded-2xl py-4 px-6 text-sm focus:outline-none focus:border-indigo-500 transition-all text-white appearance-none"
                                    >
                                        <option value="Tithe">Tithe</option>
                                        <option value="Offering">Offering</option>
                                        <option value="Special">Special Building Fund</option>
                                    </select>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-4">Method</label>
                                    <select
                                        value={newDonation.payment_method}
                                        onChange={(e) => setNewDonation({ ...newDonation, payment_method: e.target.value })}
                                        className="w-full bg-[#0b0c15] border border-[#2d2f45] rounded-2xl py-4 px-6 text-sm focus:outline-none focus:border-indigo-500 transition-all text-white appearance-none"
                                    >
                                        <option value="EFT">EFT</option>
                                        <option value="Cash">Cash</option>
                                        <option value="Card">Card Payment</option>
                                    </select>
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-4">Date of Receipt</label>
                                <input
                                    type="date"
                                    value={newDonation.donation_date}
                                    onChange={(e) => setNewDonation({ ...newDonation, donation_date: e.target.value })}
                                    className="w-full bg-[#0b0c15] border border-[#2d2f45] rounded-2xl py-4 px-6 text-sm focus:outline-none focus:border-indigo-500 transition-all text-white"
                                    required
                                />
                            </div>

                            <div className="flex gap-4 pt-4">
                                <button type="button" onClick={() => setIsAddModalOpen(false)} className="flex-1 bg-slate-800 text-white py-4 rounded-2xl font-bold">Cancel</button>
                                <button type="submit" className="flex-1 bg-indigo-600 text-white py-4 rounded-2xl font-bold font-black uppercase tracking-widest shadow-xl shadow-indigo-600/20 active:scale-95 transition-all">Record</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
