"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import AdminPanel from "@/components/admin-panel";
import UserDashboard from "@/components/user-dashboard";
import DeliveryForm from "@/components/delivery-form";
import { Skeleton } from "@/components/ui/skeleton";

export default function Dashboard() {
  const router = useRouter();
  const [userRole, setUserRole] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const role = localStorage.getItem("userRole");
    if (role) {
      setUserRole(role);
    } else {
      router.push("/login");
    }
    setIsLoading(false);
  }, [router]);

  if (isLoading || !userRole) {
    return (
      <div className="space-y-4">
         <Skeleton className="h-8 w-1/4" />
         <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <Skeleton className="h-28 w-full" />
            <Skeleton className="h-28 w-full" />
            <Skeleton className="h-28 w-full" />
         </div>
      </div>
    );
  }

  switch (userRole) {
    case "admin":
      return <AdminPanel />;
    case "user":
      return <UserDashboard />;
    case "delivery":
      return <DeliveryForm />;
    default:
      // Fallback for unknown roles
      router.push("/login");
      return null;
  }
}
