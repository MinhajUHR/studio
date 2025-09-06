
"use client";

import { useRouter } from "next/navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, Recycle, Shield, User } from "lucide-react";
import Link from "next/link";

export default function WelcomePage() {
    const router = useRouter();

    return (
        <main className="flex min-h-screen flex-col items-center justify-center p-4 bg-background">
             <div className="flex justify-center items-center mb-6">
                <Recycle className="h-12 w-12 text-primary" />
             </div>
             <h1 className="text-4xl font-bold font-headline text-primary mb-2">Welcome to বাঁচো</h1>
             <p className="text-muted-foreground mb-8">Please select your portal to continue.</p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-2xl">
               <Card className="hover:shadow-lg transition-shadow">
                 <CardHeader>
                    <div className="flex items-center gap-3 mb-2">
                        <User className="w-8 h-8 text-primary"/>
                        <CardTitle className="text-2xl font-headline">User Portal</CardTitle>
                    </div>
                    <CardDescription>
                        Access your dashboard, track points, and manage your recycling activities.
                    </CardDescription>
                 </CardHeader>
                 <CardContent>
                     <Button className="w-full" onClick={() => router.push('/login')}>
                        Go to User Login <ArrowRight className="ml-2"/>
                     </Button>
                 </CardContent>
               </Card>
               <Card className="hover:shadow-lg transition-shadow">
                 <CardHeader>
                    <div className="flex items-center gap-3 mb-2">
                        <Shield className="w-8 h-8 text-primary"/>
                        <CardTitle className="text-2xl font-headline">Admin Portal</CardTitle>
                    </div>
                    <CardDescription>
                       Manage users, system values, and oversee all operations.
                    </CardDescription>
                 </CardHeader>
                 <CardContent>
                    <Button className="w-full" onClick={() => router.push('/admin/login')}>
                        Go to Admin Login <ArrowRight className="ml-2"/>
                    </Button>
                 </CardContent>
               </Card>
            </div>
        </main>
    )
}
