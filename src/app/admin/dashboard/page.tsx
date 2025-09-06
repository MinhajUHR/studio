
"use client";

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import AdminDashboardMetrics from '@/components/admin-dashboard-metrics';
import { Button } from '@/components/ui/button';
import { LogOut, Recycle } from 'lucide-react';
import UsersTable from '@/components/users-table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import WithdrawalRequestsTable from '@/components/withdrawal-requests-table';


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

    if (isLoading) {
        return (
            <div className="flex flex-col min-h-screen bg-background p-4 md:p-8">
                <div className="sec-loading">
                    <div className="one"></div>
                </div>
            </div>
        );
    }
    
    if (!isAdmin) {
        return null;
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
                <Tabs defaultValue="dashboard" className="w-full">
                  <TabsList className="grid w-full grid-cols-3">
                    <TabsTrigger value="dashboard">Dashboard</TabsTrigger>
                    <TabsTrigger value="users">Users</TabsTrigger>
                    <TabsTrigger value="withdrawals">Withdrawals</TabsTrigger>
                  </TabsList>
                  <TabsContent value="dashboard">
                     <AdminDashboardMetrics />
                  </TabsContent>
                  <TabsContent value="users">
                    <UsersTable />
                  </TabsContent>
                  <TabsContent value="withdrawals">
                    <WithdrawalRequestsTable />
                  </TabsContent>
                </Tabs>
            </main>
        </div>
    )
}
