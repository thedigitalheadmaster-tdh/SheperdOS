"use client";

import React from 'react';
import Sidebar from '@/components/layout/Sidebar';
import Header from '@/components/layout/Header';
import ProtectedRoute from '@/components/ProtectedRoute';
import { usePathname } from 'next/navigation';

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const pathname = usePathname();

    const getTitle = () => {
        switch (pathname) {
            case '/dashboard': return 'Dashboard';
            case '/dashboard/members': return 'Members';
            case '/dashboard/services': return 'Services';
            case '/dashboard/giving': return 'Giving';
            default: return 'ShepherdOS';
        }
    };

    return (
        <ProtectedRoute>
            <div className="flex min-h-screen bg-[#0b0c15]">
                <Sidebar />
                <div className="flex-1 flex flex-col h-screen overflow-hidden">
                    <Header title={getTitle()} />
                    <main className="flex-1 overflow-y-auto p-8 custom-scrollbar">
                        {children}
                    </main>
                </div>
            </div>
        </ProtectedRoute>
    );
}
