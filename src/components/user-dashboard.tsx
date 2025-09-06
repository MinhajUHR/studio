
"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CircleDollarSign, Star, Wallet } from "lucide-react";
import { AnimatedNumber } from "./animated-number";
import type { User, AppData } from "@/lib/data";
import { getUserData, getAppData } from "@/lib/data";
import { Skeleton } from "./ui/skeleton";


const MetricCard = ({ title, value, icon: Icon, ...props }) => {
  return (
    <Card className="transition-all hover:shadow-lg hover:-translate-y-1">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        <Icon className="h-4 w-4 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold font-headline">
          <AnimatedNumber value={value} {...props} />
        </div>
      </CardContent>
    </Card>
  );
};

export default function UserDashboard() {
  const [userData, setUserData] = useState<User | null>(null);
  const [appData, setAppData] = useState<AppData | null>(null);

  useEffect(() => {
    async function fetchData() {
      const [user, app] = await Promise.all([getUserData(), getAppData()]);
      setUserData(user);
      setAppData(app);
    }
    fetchData();
  }, []);
  

  if (!userData || !appData) {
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

  const totalEarnings = userData.points * appData.todaysValue;

  return (
    <>
      <div className="text-2xl font-bold mb-4 font-headline">Your Dashboard</div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <MetricCard
          title="Today's Value"
          value={appData.todaysValue}
          prefix="৳"
          decimals={4}
          icon={CircleDollarSign}
        />
        <MetricCard
          title="Your Points"
          value={userData.points}
          decimals={0}
          icon={Star}
        />
        <MetricCard
          title="Total Earnings"
          value={totalEarnings}
          prefix="৳"
          icon={Wallet}
        />
      </div>
    </>
  );
}
