
"use client";

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Skeleton } from '@/components/ui/skeleton';
import AdminPanel from '@/components/admin-panel';
import { Button } from '@/components/ui/button';
import { LogOut, Recycle } from 'lucide-react';


export default function AdminDashboardPage() {
    const router = useRouter();
    const [isLoading, setIsLoading] = useState(true);
    const [isAdmin, setIsAdmin] = useState(false);

    useEffect(() => {
        const role = localStorage.getItem("userRole");
        if (role === 'admin') {
            setIsAdmin(true);
        } else {
            router.push('/admin/login');
        }
        setIsLoading(false);
    }, [router]);

    const handleLogout = () => {
        localStorage.removeItem("userRole");
        router.push("/admin/login");
    };

    if (isLoading || !isAdmin) {
        return (
            <div className="flex flex-col min-h-screen bg-background p-4 md:p-8">
                <Skeleton className="h-16 w-full mb-4" />
                <div className="space-y-4">
                    <Skeleton className="h-8 w-1/4" />
                    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                        <Skeleton className="h-28 w-full" />
                        <Skeleton className="h-28 w-full" />
                        <Skeleton className="h-28 w-full" />
                    </div>
                </div>
            </div>
        );
    }
    
    return (
        <div className="flex min-h-screen w-full flex-col bg-background">
            <header className="sticky top-0 flex h-16 items-center justify-between gap-4 border-b bg-card px-4 md:px-6 z-10">
                <div className="flex items-center gap-2 text-lg font-semibold md:text-base">
                    <Recycle className="h-6 w-6 text-primary" />
                    <span className="text-xl font-bold text-primary font-headline">
                        বাঁচো - Admin
                    </span>
                </div>
                <Button variant="outline" size="sm" onClick={handleLogout}>
                    <LogOut className="mr-2 h-4 w-4" />
                    Logout
                </Button>
            </header>
            <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
                <h1 className="text-2xl font-bold font-headline">Admin Dashboard</h1>
                <AdminPanel />
            </main>
        </div>
    )
}
