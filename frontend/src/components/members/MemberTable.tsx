"use client";

import { Edit2, Trash2, Mail, Phone, Calendar, Users } from 'lucide-react';
import { cn } from '@/lib/utils';

interface Member {
    id: string;
    church_id: string;
    first_name: string;
    last_name: string;
    email: string;
    phone: string;
    gender: string;
    date_of_birth: string;
    membership_status: string;
    created_at: string;
}

interface MemberTableProps {
    members: Member[];
    onEdit: (member: Member) => void;
    onDelete: (id: string) => void;
}

export default function MemberTable({ members, onEdit, onDelete }: MemberTableProps) {
    const handleDelete = (id: string, name: string) => {
        if (window.confirm(`Are you sure you want to delete ${name}?`)) {
            onDelete(id);
        }
    };

    return (
        <div className="overflow-x-auto">
            <table className="w-full">
                <thead>
                    <tr className="bg-slate-800/10 text-left">
                        <th className="px-6 py-4 text-sm font-bold text-slate-500 uppercase tracking-wider">Member</th>
                        <th className="px-6 py-4 text-sm font-bold text-slate-500 uppercase tracking-wider">Contact</th>
                        <th className="px-6 py-4 text-sm font-bold text-slate-500 uppercase tracking-wider">Status</th>
                        <th className="px-6 py-4 text-sm font-bold text-slate-500 uppercase tracking-wider">Date of Birth</th>
                        <th className="px-6 py-4 text-sm font-bold text-slate-500 uppercase tracking-wider text-right">Actions</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-[#2d2f45]">
                    {members.length === 0 ? (
                        <tr>
                            <td colSpan={5} className="px-6 py-12 text-center">
                                <div className="flex flex-col items-center gap-4">
                                    <div className="w-16 h-16 bg-slate-800 rounded-full flex items-center justify-center">
                                        <Users className="w-8 h-8 text-slate-600" />
                                    </div>
                                    <p className="text-slate-500 font-medium text-base">No members found</p>
                                </div>
                            </td>
                        </tr>
                    ) : (
                        members.map((member) => (
                            <tr key={member.id} className="hover:bg-slate-800/20 transition-colors group">
                                <td className="px-6 py-5">
                                    <div className="flex items-center gap-3">
                                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-indigo-500/20 to-purple-500/20 flex items-center justify-center font-bold text-indigo-400 border border-indigo-500/20 text-base">
                                            {member.first_name[0]}{member.last_name[0]}
                                        </div>
                                        <div className="flex flex-col">
                                            <span className="text-base font-bold text-white group-hover:text-indigo-400 transition-colors">
                                                {member.first_name} {member.last_name}
                                            </span>
                                            <span className="text-sm text-slate-500">{member.gender}</span>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-6 py-5">
                                    <div className="flex flex-col gap-2">
                                        <div className="flex items-center gap-2 text-sm text-slate-400">
                                            <Mail className="w-4 h-4 text-indigo-500" />
                                            <span className="truncate max-w-[200px]">{member.email}</span>
                                        </div>
                                        <div className="flex items-center gap-2 text-sm text-slate-400">
                                            <Phone className="w-4 h-4 text-indigo-500" />
                                            {member.phone}
                                        </div>
                                    </div>
                                </td>
                                <td className="px-6 py-5">
                                    <span className={cn(
                                        "px-3 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider inline-block",
                                        member.membership_status === 'Leader' ? "bg-indigo-500/10 text-indigo-500 border border-indigo-500/20" :
                                            member.membership_status === 'Member' ? "bg-emerald-500/10 text-emerald-500 border border-emerald-500/20" :
                                                "bg-slate-500/10 text-slate-400 border border-slate-500/20"
                                    )}>
                                        {member.membership_status}
                                    </span>
                                </td>
                                <td className="px-6 py-5">
                                    <div className="flex items-center gap-2 text-sm text-slate-400">
                                        <Calendar className="w-4 h-4 text-indigo-500" />
                                        {new Date(member.date_of_birth).toLocaleDateString('en-US', {
                                            year: 'numeric',
                                            month: 'short',
                                            day: 'numeric'
                                        })}
                                    </div>
                                </td>
                                <td className="px-6 py-5 text-right">
                                    <div className="flex justify-end gap-2">
                                        <button
                                            onClick={() => onEdit(member)}
                                            className="p-2.5 bg-slate-800 rounded-xl text-slate-400 hover:text-white hover:bg-indigo-600 transition-all"
                                            title="Edit member"
                                        >
                                            <Edit2 className="w-4 h-4" />
                                        </button>
                                        <button
                                            onClick={() => handleDelete(member.id, `${member.first_name} ${member.last_name}`)}
                                            className="p-2.5 bg-slate-800 rounded-xl text-slate-400 hover:text-rose-500 hover:bg-rose-500/10 transition-all"
                                            title="Delete member"
                                        >
                                            <Trash2 className="w-4 h-4" />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))
                    )}
                </tbody>
            </table>
        </div>
    );
}
