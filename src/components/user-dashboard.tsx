
"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CircleDollarSign, Star, Wallet } from "lucide-react";
import { AnimatedNumber } from "./animated-number";

// Mock data, in a real app this would come from an API
const MOCK_USER_DATA = {
  points: 1572,
};
const MOCK_APP_DATA = {
  todaysValue: 0.05,
};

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
  const [userPoints] = useState(MOCK_USER_DATA.points);
  const [todaysValue] = useState(MOCK_APP_DATA.todaysValue);

  const totalEarnings = userPoints * todaysValue;

  return (
    <>
      <div className="text-2xl font-bold mb-4 font-headline">Your Dashboard</div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <MetricCard
          title="Today's Value"
          value={todaysValue}
          prefix="৳"
          decimals={4}
          icon={CircleDollarSign}
        />
        <MetricCard
          title="Your Points"
          value={userPoints}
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
