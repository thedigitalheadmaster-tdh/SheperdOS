"use client";

import React, { useState, useMemo, useEffect } from 'react';
import { Plus } from 'lucide-react';
import apiClient from '@/lib/api-client';
import SearchBar from '@/components/members/SearchBar';
import MemberTable from '@/components/members/MemberTable';
import MemberForm from '@/components/members/MemberForm';
import Pagination from '@/components/members/Pagination';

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

interface MemberFormData {
    first_name: string;
    last_name: string;
    email: string;
    phone: string;
    membership_status: string;
    date_of_birth: string;
    gender: string;
}

export default function MembersPage() {
    const [members, setMembers] = useState<Member[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [editingMember, setEditingMember] = useState<Member | null>(null);

    const itemsPerPage = 10;

    useEffect(() => {
        fetchMembers();
    }, []);

    const fetchMembers = async () => {
        setLoading(true);
        try {
            const response = await apiClient.get('/members');
            setMembers(response.data);
        } catch (error) {
            console.error('Error fetching members:', error);
        } finally {
            setLoading(false);
        }
    };

    // Filter members based on search
    const filteredMembers = useMemo(() => {
        return members.filter(member =>
            member.first_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            member.last_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            member.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
            member.phone.includes(searchTerm)
        );
    }, [members, searchTerm]);

    // Pagination calculations
    const totalPages = Math.ceil(filteredMembers.length / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const currentMembers = filteredMembers.slice(startIndex, endIndex);

    // Reset to page 1 when search changes
    const handleSearchChange = (value: string) => {
        setSearchTerm(value);
        setCurrentPage(1);
    };

    const handlePageChange = (page: number) => {
        setCurrentPage(page);
    };

    const handleAddMember = () => {
        setEditingMember(null);
        setIsFormOpen(true);
    };

    const handleEditMember = (member: Member) => {
        setEditingMember(member);
        setIsFormOpen(true);
    };

    const handleDeleteMember = async (id: string) => {
        if (!confirm('Are you sure you want to delete this member?')) return;
        try {
            await apiClient.delete(`/members/${id}`);
            setMembers(members.filter(m => m.id !== id));
        } catch (error) {
            console.error('Error deleting member:', error);
            alert('Failed to delete member');
        }
    };

    const handleFormSubmit = async (formData: MemberFormData) => {
        try {
            if (editingMember) {
                const response = await apiClient.put(`/members/${editingMember.id}`, formData);
                setMembers(members.map(m =>
                    m.id === editingMember.id ? response.data : m
                ));
            } else {
                const response = await apiClient.post('/members', formData);
                setMembers([response.data, ...members]);
            }
            setIsFormOpen(false);
            setEditingMember(null);
        } catch (error) {
            console.error('Error saving member:', error);
            alert('Failed to save member. Please check if email is unique.');
        }
    };

    const handleFormClose = () => {
        setIsFormOpen(false);
        setEditingMember(null);
    };

    return (
        <div className="max-w-7xl mx-auto space-y-6 p-4 sm:p-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
                        Member Directory
                    </h1>
                    <p className="text-slate-400 text-base mt-2">
                        Manage and track your congregation members
                    </p>
                </div>
                <button
                    onClick={handleAddMember}
                    className="bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-3 rounded-2xl font-bold flex items-center gap-2 shadow-lg shadow-indigo-600/20 transition-all active:scale-95 text-base"
                >
                    <Plus className="w-5 h-5" />
                    <span>Add Member</span>
                </button>
            </div>

            {/* Main Card */}
            <div className="bg-[#151623] border border-[#2d2f45] rounded-3xl overflow-hidden shadow-xl">
                {/* Search Section */}
                <div className="p-4 sm:p-6 border-b border-[#2d2f45] flex flex-col md:flex-row justify-between items-center gap-4">
                    <SearchBar
                        searchTerm={searchTerm}
                        onSearchChange={handleSearchChange}
                        placeholder="Search members by name, email, or phone..."
                    />

                    <div className="flex items-center gap-3 w-full md:w-auto">
                        <span className="text-sm font-medium text-slate-500 uppercase tracking-wider">
                            Total:
                        </span>
                        <span className="text-base font-bold text-white bg-indigo-600/10 px-4 py-2 rounded-xl border border-indigo-500/20">
                            {filteredMembers.length} {filteredMembers.length === 1 ? 'member' : 'members'}
                        </span>
                    </div>
                </div>

                {/* Table */}
                <MemberTable
                    members={currentMembers}
                    onEdit={handleEditMember}
                    onDelete={handleDeleteMember}
                />

                {/* Pagination */}
                {filteredMembers.length > 0 && totalPages > 1 && (
                    <Pagination
                        currentPage={currentPage}
                        totalPages={totalPages}
                        totalItems={filteredMembers.length}
                        itemsPerPage={itemsPerPage}
                        onPageChange={handlePageChange}
                    />
                )}
            </div>

            {/* Form Modal */}
            <MemberForm
                isOpen={isFormOpen}
                onClose={handleFormClose}
                onSubmit={handleFormSubmit}
                initialData={editingMember}
                mode={editingMember ? 'edit' : 'add'}
            />
        </div>
    );
}
