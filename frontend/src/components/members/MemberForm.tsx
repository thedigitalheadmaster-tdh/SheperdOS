"use client";

import { X } from 'lucide-react';
import { useState, useEffect } from 'react';

interface MemberFormData {
    first_name: string;
    last_name: string;
    email: string;
    phone: string;
    membership_status: string;
    date_of_birth: string;
    gender: string;
}

interface MemberFormProps {
    isOpen: boolean;
    onClose: () => void;
    onSubmit: (data: MemberFormData) => void;
    initialData?: MemberFormData | null;
    mode: 'add' | 'edit';
}

const emptyFormData: MemberFormData = {
    first_name: '',
    last_name: '',
    email: '',
    phone: '',
    membership_status: 'Member',
    date_of_birth: new Date().toISOString().split('T')[0],
    gender: 'Male'
};

export default function MemberForm({ isOpen, onClose, onSubmit, initialData, mode }: MemberFormProps) {
    const [formData, setFormData] = useState<MemberFormData>(emptyFormData);

    useEffect(() => {
        if (initialData) {
            setFormData(initialData);
        } else {
            setFormData(emptyFormData);
        }
    }, [initialData, isOpen]);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSubmit(formData);
        setFormData(emptyFormData);
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[100] flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-300">
            <div className="bg-[#151623] border border-[#2d2f45] w-full max-w-2xl rounded-3xl shadow-2xl max-h-[90vh] overflow-y-auto animate-in zoom-in-95 duration-300">
                {/* Header */}
                <div className="sticky top-0 bg-[#151623] border-b border-[#2d2f45] px-6 sm:px-8 py-6 flex items-center justify-between">
                    <h2 className="text-2xl font-bold text-white">
                        {mode === 'edit' ? 'Edit Member Details' : 'Register New Member'}
                    </h2>
                    <button
                        onClick={onClose}
                        className="p-2 rounded-xl hover:bg-slate-800 text-slate-400 hover:text-white transition-all"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-6">
                    {/* Name Fields */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                        <div className="space-y-2">
                            <label className="text-sm font-bold text-slate-400 uppercase tracking-wider ml-4">
                                First Name
                            </label>
                            <input
                                name="first_name"
                                value={formData.first_name}
                                onChange={handleInputChange}
                                className="w-full bg-[#0b0c15] border border-[#2d2f45] rounded-2xl py-4 px-6 text-base focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition-all text-white"
                                placeholder="e.g. Thabo"
                                required
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-bold text-slate-400 uppercase tracking-wider ml-4">
                                Last Name
                            </label>
                            <input
                                name="last_name"
                                value={formData.last_name}
                                onChange={handleInputChange}
                                className="w-full bg-[#0b0c15] border border-[#2d2f45] rounded-2xl py-4 px-6 text-base focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition-all text-white"
                                placeholder="e.g. Molefe"
                                required
                            />
                        </div>
                    </div>

                    {/* Contact Fields */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                        <div className="space-y-2">
                            <label className="text-sm font-bold text-slate-400 uppercase tracking-wider ml-4">
                                Email Address
                            </label>
                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleInputChange}
                                className="w-full bg-[#0b0c15] border border-[#2d2f45] rounded-2xl py-4 px-6 text-base focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition-all text-white"
                                placeholder="thabo@example.com"
                                required
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-bold text-slate-400 uppercase tracking-wider ml-4">
                                Phone Number
                            </label>
                            <input
                                name="phone"
                                value={formData.phone}
                                onChange={handleInputChange}
                                className="w-full bg-[#0b0c15] border border-[#2d2f45] rounded-2xl py-4 px-6 text-base focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition-all text-white"
                                placeholder="082 123 4567"
                                required
                            />
                        </div>
                    </div>

                    {/* Additional Fields */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
                        <div className="space-y-2">
                            <label className="text-sm font-bold text-slate-400 uppercase tracking-wider ml-4">
                                Status
                            </label>
                            <select
                                name="membership_status"
                                value={formData.membership_status}
                                onChange={handleInputChange}
                                className="w-full bg-[#0b0c15] border border-[#2d2f45] rounded-2xl py-4 px-6 text-base focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition-all text-white appearance-none cursor-pointer"
                            >
                                <option value="Member">Member</option>
                                <option value="Leader">Leader</option>
                                <option value="Visitor">Visitor</option>
                            </select>
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-bold text-slate-400 uppercase tracking-wider ml-4">
                                Gender
                            </label>
                            <select
                                name="gender"
                                value={formData.gender}
                                onChange={handleInputChange}
                                className="w-full bg-[#0b0c15] border border-[#2d2f45] rounded-2xl py-4 px-6 text-base focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition-all text-white appearance-none cursor-pointer"
                            >
                                <option value="Male">Male</option>
                                <option value="Female">Female</option>
                            </select>
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-bold text-slate-400 uppercase tracking-wider ml-4">
                                Date of Birth
                            </label>
                            <input
                                type="date"
                                name="date_of_birth"
                                value={formData.date_of_birth}
                                onChange={handleInputChange}
                                className="w-full bg-[#0b0c15] border border-[#2d2f45] rounded-2xl py-4 px-6 text-base focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition-all text-white"
                            />
                        </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex flex-col sm:flex-row gap-3 pt-4">
                        <button
                            type="button"
                            onClick={onClose}
                            className="flex-1 bg-slate-800 hover:bg-slate-700 text-white py-4 rounded-2xl font-bold transition-all shadow-xl shadow-black/20 text-base"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="flex-1 bg-indigo-600 hover:bg-indigo-500 text-white py-4 rounded-2xl font-bold transition-all shadow-xl shadow-indigo-600/20 text-base"
                        >
                            {mode === 'edit' ? 'Update Member' : 'Register Member'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
