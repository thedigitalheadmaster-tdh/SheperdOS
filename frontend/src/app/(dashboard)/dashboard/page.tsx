"use client";

import React from 'react';
import { MEMBERS, ATTENDANCE, DONATIONS, CURRENT_USER } from '@/data/mockData';
import {
    Users,
    Calendar,
    Wallet,
    ArrowUpRight,
    ArrowDownRight,
    ChevronRight,
    PlusCircle,
    HandHeart,
    UserPlus
} from 'lucide-react';
import { cn } from '@/lib/utils';

const StatCard = ({ title, value, icon: Icon, change, trend, subtext }: any) => (
    <div className="bg-[#151623] border border-[#2d2f45] rounded-2xl p-6 hover:border-[#3d3f5a] transition-colors group">
        <div className="flex justify-between items-start mb-4">
            <div className="p-2.5 bg-[#0b0c15] rounded-xl border border-[#2d2f45] group-hover:border-indigo-500/30 transition-colors">
                <Icon className="w-5 h-5 text-indigo-400" />
            </div>
            {change && (
                <span className={cn(
                    "text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1",
                    trend === 'up' ? "text-emerald-400 bg-emerald-500/10" : "text-rose-400 bg-rose-500/10"
                )}>
                    {trend === 'up' ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                    {change}
                </span>
            )}
        </div>
        <div>
            <p className="text-xs font-medium text-slate-500 uppercase tracking-wider mb-1">{title}</p>
            <h3 className="text-3xl font-bold text-white tracking-tight">{value}</h3>
            {subtext && <p className="text-[11px] text-slate-500 mt-2 font-medium">{subtext}</p>}
        </div>
    </div>
);

export default function DashboardPage() {
    // Basic stats calculation
    const totalMembers = MEMBERS.length;
    const thisMonthDonations = DONATIONS.reduce((acc, curr) => acc + Number(curr.amount), 0);
    const avgAttendance = Math.round(ATTENDANCE.filter(a => a.status === 'Present').length / 1); // Mock simplification

    // Prepare "Recent Activity" list
    const activities = [
        ...MEMBERS.map(m => ({
            id: m.id,
            type: 'member',
            title: 'New Member Joined',
            detail: `${m.first_name} ${m.last_name}`,
            date: m.created_at,
            icon: UserPlus,
            color: 'text-blue-400'
        })),
        ...DONATIONS.map(d => ({
            id: d.id,
            type: 'donation',
            title: 'Donation Received',
            detail: `R${d.amount.toLocaleString()} for ${d.category}`,
            date: d.created_at,
            icon: HandHeart,
            color: 'text-emerald-400'
        }))
    ].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()).slice(0, 6);

    const today = new Date().toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });

    return (
        <div className="max-w-6xl mx-auto space-y-10 py-4">
            {/* Header */}
            <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-white tracking-tight">
                        Hello, {CURRENT_USER.name.split(' ')[1]}
                    </h1>
                    <p className="text-sm text-slate-500 mt-1">{today}</p>
                </div>
                <div className="flex items-center gap-3">
                    <button className="flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-bold transition-all shadow-lg shadow-indigo-600/20">
                        <PlusCircle className="w-4 h-4" />
                        Record Service
                    </button>
                </div>
            </header>

            {/* Stat Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <StatCard
                    title="Total Members"
                    value={totalMembers}
                    icon={Users}
                    change="2.4%"
                    trend="up"
                    subtext="Across all departments"
                />
                <StatCard
                    title="Avg Attendance"
                    value={avgAttendance}
                    icon={Calendar}
                    change="5.1%"
                    trend="up"
                    subtext="Based on last 4 services"
                />
                <StatCard
                    title="Monthly Giving"
                    value={`R${thisMonthDonations.toLocaleString()}`}
                    icon={Wallet}
                    change="12.5%"
                    trend="up"
                    subtext="Total collected this month"
                />
            </div>

            {/* Recent Activity Section */}
            <div className="bg-[#151623] border border-[#2d2f45] rounded-3xl overflow-hidden">
                <div className="px-8 py-6 border-b border-[#2d2f45] flex justify-between items-center">
                    <h3 className="text-lg font-bold text-white">Recent Activity</h3>
                    <button className="text-xs font-bold text-indigo-400 hover:text-indigo-300 transition-colors flex items-center gap-1 uppercase tracking-widest">
                        View All <ChevronRight className="w-3 h-3" />
                    </button>
                </div>
                <div className="divide-y divide-[#2d2f45]">
                    {activities.map((activity) => (
                        <div key={activity.id} className="px-8 py-5 flex items-center justify-between hover:bg-[#1e1f30] transition-colors group">
                            <div className="flex items-center gap-4">
                                <div className={cn("p-2 rounded-xl bg-[#0b0c15] border border-[#2d2f45] group-hover:border-indigo-500/20 transition-colors", activity.color)}>
                                    <activity.icon className="w-4 h-4" />
                                </div>
                                <div>
                                    <p className="text-sm font-bold text-white">{activity.title}</p>
                                    <p className="text-xs text-slate-500 mt-0.5">{activity.detail}</p>
                                </div>
                            </div>
                            <div className="text-right">
                                <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                                    {new Date(activity.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                                </p>
                                <p className="text-[10px] text-slate-600 mt-0.5">
                                    {new Date(activity.date).toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' })}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Quote of the day - Optional but fits minimalistic vibes */}
            <footer className="text-center py-6 border-t border-[#2d2f45]/50">
                <p className="text-slate-600 text-[11px] font-medium italic max-w-md mx-auto">
                    "The greatness of a community is most accurately measured by the compassionate actions of its members."
                </p>
            </footer>
        </div>
    );
}
