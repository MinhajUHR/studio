
"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CircleDollarSign, Star, Wallet, History } from "lucide-react";
import { AnimatedNumber } from "./animated-number";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

// Mock data, in a real app this would come from an API
const MOCK_USER_DATA = {
  points: 1572,
};
const MOCK_APP_DATA = {
  todaysValue: 0.05,
};

const MOCK_WITHDRAWAL_HISTORY = [
  {
    date: "2024-08-15",
    amount: 50.75,
    method: "bKash",
    status: "Done",
  },
  {
    date: "2024-09-01",
    amount: 120.0,
    method: "Bank Transfer",
    status: "Processing",
  },
  {
    date: "2024-07-20",
    amount: 35.5,
    method: "Nagad",
    status: "Done",
  },
];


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

      <Card className="mt-6">
        <CardHeader>
           <div className="flex items-center gap-2">
            <History className="h-5 w-5 text-primary" />
            <CardTitle>Withdrawal History</CardTitle>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Date</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Method</TableHead>
                <TableHead className="text-right">Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {MOCK_WITHDRAWAL_HISTORY.map((item, index) => (
                <TableRow key={index}>
                  <TableCell>{item.date}</TableCell>
                  <TableCell>৳{item.amount.toFixed(2)}</TableCell>
                  <TableCell>{item.method}</TableCell>
                  <TableCell className="text-right">
                    <Badge
                      variant={item.status === "Done" ? "default" : "secondary"}
                      className={item.status === 'Done' ? 'bg-primary/80' : 'bg-accent/80 text-accent-foreground'}
                    >
                      {item.status}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </>
  );
}
