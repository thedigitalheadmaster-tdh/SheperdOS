"use client";

import React, { useState } from 'react';
import { EVENTS, ATTENDANCE, MEMBERS } from '@/data/mockData';
import { Calendar, Plus, Users, Search, CheckCircle2, ChevronRight, X } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function ServicesPage() {
    const [services, setServices] = useState(EVENTS);
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const [selectedService, setSelectedService] = useState<any>(null);
    const [attendees, setAttendees] = useState<any>({});
    const [newService, setNewService] = useState({
        name: '',
        event_date: new Date().toISOString().split('T')[0],
        type: 'Sunday',
    });

    const handleAddService = (e: React.FormEvent) => {
        e.preventDefault();
        const service = {
            ...newService,
            id: crypto.randomUUID(),
            church_id: "c1b2c3d4-e5f6-4a5b-8c9d-0e1f2a3b4c5d",
            created_at: new Date().toISOString()
        };
        setServices([...services, service]);
        setIsAddModalOpen(false);
        setNewService({
            name: '',
            event_date: new Date().toISOString().split('T')[0],
            type: 'Sunday',
        });
    };

    const handleOpenAttendance = (service: any) => {
        setSelectedService(service);
        const currentAttendees = new Set(
            ATTENDANCE
                .filter((a: any) => a.event_id === service.id && a.status === 'Present')
                .map((a: any) => a.member_id)
        );
        setAttendees((prev: any) => ({ ...prev, [service.id]: currentAttendees }));
    };

    const toggleAttendance = (memberId: string) => {
        if (!selectedService) return;

        setAttendees((prev: any) => {
            const serviceAttendees = new Set(prev[selectedService.id] || []);
            if (serviceAttendees.has(memberId)) {
                serviceAttendees.delete(memberId);
            } else {
                serviceAttendees.add(memberId);
            }
            return {
                ...prev,
                [selectedService.id]: serviceAttendees
            };
        });
    };

    const getAttendanceCount = (serviceId: string) => {
        if (attendees[serviceId]) return attendees[serviceId].size;
        return ATTENDANCE.filter((a: any) => a.event_id === serviceId && a.status === 'Present').length;
    };

    return (
        <div className="max-w-7xl mx-auto space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-white tracking-tight">Service History</h1>
                    <p className="text-slate-500 text-sm mt-1">Track attendance and manage your church services</p>
                </div>
                <button
                    onClick={() => setIsAddModalOpen(true)}
                    className="bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-3 rounded-2xl font-bold flex items-center gap-2 shadow-lg shadow-indigo-600/20 transition-all active:scale-95"
                >
                    <Plus className="w-5 h-5" />
                    <span>New Service</span>
                </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-4">
                    {services.map((service: any) => (
                        <div
                            key={service.id}
                            className="bg-[#151623] border border-[#2d2f45] rounded-3xl p-6 hover:border-[#4a4d6e] transition-all group relative overflow-hidden"
                        >
                            <div className="flex justify-between items-center relative z-10">
                                <div className="flex items-center gap-5">
                                    <div className="w-14 h-14 bg-slate-800 rounded-2xl flex items-center justify-center text-indigo-400 group-hover:scale-110 transition-transform">
                                        <Calendar className="w-7 h-7" />
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-bold text-white group-hover:text-indigo-400 transition-colors">{service.name}</h3>
                                        <div className="flex items-center gap-3 mt-1">
                                            <span className="text-xs text-slate-500 font-medium">{new Date(service.event_date).toLocaleDateString()}</span>
                                            <span className="w-1 h-1 rounded-full bg-slate-700" />
                                            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest bg-slate-800 px-2 py-0.5 rounded-md">{service.type}</span>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex items-center gap-6">
                                    <div className="text-right hidden sm:block">
                                        <p className="text-2xl font-black text-white">{getAttendanceCount(service.id)}</p>
                                        <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Attendees</p>
                                    </div>
                                    <button
                                        onClick={() => handleOpenAttendance(service)}
                                        className="bg-slate-800 hover:bg-slate-700 text-white px-5 py-3 rounded-xl font-bold text-sm flex items-center gap-2 transition-all shadow-xl"
                                    >
                                        <span>Log Attendance</span>
                                        <ChevronRight className="w-4 h-4" />
                                    </button>
                                </div>
                            </div>
                            <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-600/5 rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none group-hover:bg-indigo-600/10 transition-colors" />
                        </div>
                    ))}
                </div>

                <div className="space-y-6">
                    <div className="bg-[#151623] border border-[#2d2f45] rounded-[2rem] p-8">
                        <h3 className="text-lg font-bold text-white mb-6">Service Statistics</h3>
                        <div className="space-y-6">
                            <div className="bg-[#0b0c15] p-5 rounded-2xl border border-[#2d2f45]">
                                <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-1">Total Services</p>
                                <p className="text-3xl font-black text-white">{services.length}</p>
                            </div>
                            <div className="bg-[#0b0c15] p-5 rounded-2xl border border-[#2d2f45]">
                                <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-1">Average Attendance</p>
                                <p className="text-3xl font-black text-indigo-400">
                                    {Math.round(services.reduce((acc, s) => acc + getAttendanceCount(s.id), 0) / services.length)}
                                </p>
                            </div>
                            <div className="bg-indigo-600/10 p-5 rounded-2xl border border-indigo-500/20">
                                <p className="text-xs font-bold text-indigo-400 uppercase tracking-widest mb-1">Highest Attendance</p>
                                <p className="text-3xl font-black text-indigo-200">
                                    {Math.max(...services.map(s => getAttendanceCount(s.id)))}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Add Service Modal */}
            {isAddModalOpen && (
                <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[100] flex items-center justify-center p-6 animate-in fade-in duration-300">
                    <div className="bg-[#151623] border border-[#2d2f45] w-full max-w-md rounded-[2.5rem] p-10 shadow-2xl animate-in zoom-in-95 duration-300">
                        <h2 className="text-2xl font-bold text-white mb-8">Schedule New Service</h2>
                        <form onSubmit={handleAddService} className="space-y-6">
                            <div className="space-y-2">
                                <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-4">Service Name</label>
                                <input
                                    value={newService.name}
                                    onChange={(e) => setNewService({ ...newService, name: e.target.value })}
                                    className="w-full bg-[#0b0c15] border border-[#2d2f45] rounded-2xl py-4 px-6 text-sm focus:outline-none focus:border-indigo-500 transition-all text-white"
                                    placeholder="e.g. Sunday Celebration"
                                    required
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-4">Event Date</label>
                                <input
                                    type="date"
                                    value={newService.event_date}
                                    onChange={(e) => setNewService({ ...newService, event_date: e.target.value })}
                                    className="w-full bg-[#0b0c15] border border-[#2d2f45] rounded-2xl py-4 px-6 text-sm focus:outline-none focus:border-indigo-500 transition-all text-white"
                                    required
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-4">Service Type</label>
                                <select
                                    value={newService.type}
                                    onChange={(e) => setNewService({ ...newService, type: e.target.value })}
                                    className="w-full bg-[#0b0c15] border border-[#2d2f45] rounded-2xl py-4 px-6 text-sm focus:outline-none focus:border-indigo-500 transition-all text-white appearance-none"
                                >
                                    <option value="Sunday">Sunday Service</option>
                                    <option value="Prayer">Prayer Meeting</option>
                                    <option value="Event">Special Event</option>
                                </select>
                            </div>
                            <div className="flex gap-4 pt-4">
                                <button type="button" onClick={() => setIsAddModalOpen(false)} className="flex-1 bg-slate-800 text-white py-4 rounded-2xl font-bold">Cancel</button>
                                <button type="submit" className="flex-1 bg-indigo-600 text-white py-4 rounded-2xl font-bold">Create</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Attendance Modal */}
            {selectedService && (
                <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[100] flex items-center justify-center p-6 animate-in fade-in duration-300">
                    <div className="bg-[#151623] border border-[#2d2f45] w-full max-w-2xl h-[80vh] rounded-[2.5rem] flex flex-col shadow-2xl animate-in zoom-in-95 duration-300">
                        <div className="p-10 border-b border-[#2d2f45] flex justify-between items-start">
                            <div>
                                <h2 className="text-2xl font-bold text-white mb-2">Attendance Log</h2>
                                <div className="flex items-center gap-3">
                                    <span className="text-indigo-400 font-bold">{selectedService.name}</span>
                                    <span className="w-1 h-1 rounded-full bg-slate-700" />
                                    <span className="text-slate-500 text-sm">{new Date(selectedService.event_date).toLocaleDateString()}</span>
                                </div>
                            </div>
                            <button
                                onClick={() => setSelectedService(null)}
                                className="p-3 bg-[#0b0c15] rounded-full text-slate-500 hover:text-white transition-all border border-[#2d2f45]"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        <div className="flex-1 overflow-y-auto p-10 space-y-3 custom-scrollbar">
                            {MEMBERS.map(member => {
                                const isPresent = (attendees[selectedService.id] || new Set()).has(member.id);
                                return (
                                    <div
                                        key={member.id}
                                        onClick={() => toggleAttendance(member.id)}
                                        className={cn(
                                            "flex items-center justify-between p-4 rounded-2xl cursor-pointer transition-all border",
                                            isPresent
                                                ? "bg-indigo-600/10 border-indigo-500/30 ring-1 ring-indigo-500/20"
                                                : "bg-[#0b0c15] border-[#2d2f45] hover:border-slate-600"
                                        )}
                                    >
                                        <div className="flex items-center gap-4">
                                            <div className={cn(
                                                "w-6 h-6 rounded-lg flex items-center justify-center transition-all",
                                                isPresent ? "bg-indigo-500 text-white" : "bg-slate-800 border-2 border-slate-700 text-transparent"
                                            )}>
                                                <CheckCircle2 className="w-4 h-4" />
                                            </div>
                                            <div>
                                                <p className="text-sm font-bold text-white">{member.first_name} {member.last_name}</p>
                                                <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">{member.membership_status}</p>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>

                        <div className="p-10 bg-[#0b0c15] rounded-b-[2.5rem] border-t border-[#2d2f45] flex justify-between items-center">
                            <div>
                                <span className="text-xs font-bold text-slate-500 uppercase tracking-widest block mb-1">Total Present</span>
                                <span className="text-2xl font-black text-white">{(attendees[selectedService.id] || new Set()).size} <span className="text-slate-600 text-sm">/ {MEMBERS.length}</span></span>
                            </div>
                            <button
                                onClick={() => setSelectedService(null)}
                                className="bg-indigo-600 hover:bg-indigo-500 text-white px-10 py-4 rounded-2xl font-bold shadow-xl shadow-indigo-600/20 active:scale-95 transition-all"
                            >
                                Save Changes
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
