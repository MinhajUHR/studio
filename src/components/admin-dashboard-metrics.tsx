
"use client";

import { useEffect, useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { getAppData, getAllUsers, updateBankBalance, type AppData, type User } from "@/lib/data";
import { AnimatedNumber } from "./animated-number";
import { Banknote, Landmark, Users, Package } from "lucide-react";
import AdminPanel from "./admin-panel";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { useToast } from "@/hooks/use-toast";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "./ui/form";
import { Loader2 } from "lucide-react";

const balanceSchema = z.object({
  newBalance: z.coerce.number().min(0, "Balance cannot be negative."),
});

const MetricCard = ({ title, value, icon: Icon, ...props }) => (
  <Card>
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

export default function AdminDashboardMetrics() {
  const [appData, setAppData] = useState<AppData | null>(null);
  const [users, setUsers] = useState<User[]>([]);
  const [isUpdatingBalance, setIsUpdatingBalance] = useState(false);
  const [key, setKey] = useState(0); // To force re-render on data change
  const { toast } = useToast();

  useEffect(() => {
    async function fetchData() {
      const [appData, usersData] = await Promise.all([getAppData(), getAllUsers()]);
      setAppData(appData);
      setUsers(usersData);
    }
    fetchData();
  }, [key]);

  const form = useForm<z.infer<typeof balanceSchema>>({
    resolver: zodResolver(balanceSchema),
    values: {
        newBalance: appData?.totalBankBalance ?? 0,
    }
  });
  
  const handleUpdateBalance = async (values: z.infer<typeof balanceSchema>) => {
      setIsUpdatingBalance(true);
      await updateBankBalance(values.newBalance);
      setKey(prevKey => prevKey + 1); // Trigger re-fetch
      setIsUpdatingBalance(false);
      toast({
          title: "Success",
          description: "Total bank balance has been updated."
      })

  }

  if (!appData) {
    return (
      <div className="flex flex-col min-h-screen bg-background">
        <div className="sec-loading">
          <div className="one"></div>
        </div>
      </div>
    );
  }
  
  const totalUserPoints = users.reduce((acc, user) => acc + user.points, 0);

  return (
    <div className="space-y-6 pt-4">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <MetricCard title="Total Bank Balance" value={appData.totalBankBalance} icon={Landmark} prefix="৳" decimals={2} />
        <MetricCard title="Total Users" value={appData.activeUsersCount} icon={Users} decimals={0} />
        <MetricCard title="Total User Points" value={totalUserPoints} icon={Package} decimals={0} />
        <MetricCard title="Est. Liability" value={totalUserPoints * appData.todaysValue} icon={Banknote} prefix="৳" decimals={2} />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
         <div className="lg:col-span-2">
            <AdminPanel />
         </div>
         <div className="lg:col-span-1">
            <Card>
                <CardHeader>
                    <CardTitle>Manage Bank Balance</CardTitle>
                    <CardDescription>Update the total available funds.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Form {...form}>
                        <form onSubmit={form.handleSubmit(handleUpdateBalance)} className="space-y-4">
                            <FormField
                                control={form.control}
                                name="newBalance"
                                render={({ field }) => (
                                    <FormItem>
                                    <FormLabel>New Balance</FormLabel>
                                    <FormControl>
                                        <Input type="number" step="100" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <Button type="submit" disabled={isUpdatingBalance}>
                                {isUpdatingBalance && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                                {isUpdatingBalance ? "Updating..." : "Update Balance"}
                            </Button>
                        </form>
                    </Form>
                </CardContent>
            </Card>
         </div>
      </div>
    </div>
  );
}
