
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import UserDashboard from "@/components/user-dashboard";
import DeliveryForm from "@/components/delivery-form";

export default function Dashboard({ layoutKey }: { layoutKey?: number }) {
  const router = useRouter();
  const [userRole, setUserRole] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const role = localStorage.getItem("userRole");
    if (role) {
      if (role === 'admin') {
        router.push('/admin/dashboard');
      } else {
        setUserRole(role);
      }
    } else {
      router.push("/login");
    }
    setIsLoading(false);
  }, [router, layoutKey]);

  if (isLoading || !userRole) {
    return (
       <div className="flex flex-col min-h-screen bg-background">
         <div className="sec-loading">
            <div className="one"></div>
         </div>
      </div>
    );
  }

  // Passing the key forces the component to re-mount and re-fetch data
  switch (userRole) {
    case "user":
      return <UserDashboard key={layoutKey} />;
    case "delivery":
      return <DeliveryForm key={layoutKey} />;
    default:
      // Fallback for unknown roles
      router.push("/login");
      return null;
  }
}
