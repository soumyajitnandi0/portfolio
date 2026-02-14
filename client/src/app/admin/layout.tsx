'use client';

import { useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import AdminSidebar from '@/components/admin/AdminSidebar';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
    const router = useRouter();
    const pathname = usePathname();
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        // Skip auth check for login page
        if (pathname === '/admin/login') {
            setIsAuthenticated(true);
            setIsLoading(false);
            return;
        }

        const token = localStorage.getItem('token');
        if (!token) {
            router.push('/admin/login');
        } else {
            setIsAuthenticated(true);
        }
        setIsLoading(false);
    }, [pathname, router]);

    if (isLoading) {
        return (
            <div className="h-screen flex items-center justify-center bg-[#282c20] text-[#b1c73a]">
                Loading...
            </div>
        );
    }

    if (pathname === '/admin/login') {
        return <>{children}</>;
    }

    return (
        <div className="min-h-screen bg-[#282c20]">
            <AdminSidebar />
            <main className="ml-64 p-8 min-h-screen">
                {children}
            </main>
        </div>
    );
}
