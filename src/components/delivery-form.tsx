"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { PackageCheck, User as UserIcon } from "lucide-react";
import { useEffect, useState } from "react";
import { addCollectedBottles, getDeliveryUsers } from "@/lib/data";

const formSchema = z.object({
  userId: z.string().min(1, "Please select a user."),
  bottles: z.coerce.number().int().min(1, "Must be at least 1 bottle."),
});

export default function DeliveryForm() {
  const { toast } = useToast();
  const [users, setUsers] = useState<{id: string, name: string}[]>([]);

  useEffect(() => {
    async function loadUsers() {
      const deliveryUsers = await getDeliveryUsers();
      setUsers(deliveryUsers);
    }
    loadUsers();
  }, []);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      userId: "",
      bottles: undefined,
    },
  });

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    // In a real app, you would send this to the server
    await addCollectedBottles(values.userId, values.bottles);
    const selectedUser = users.find((u) => u.id === values.userId);
    toast({
      title: "Success!",
      description: `${values.bottles} bottles (points) added for ${selectedUser?.name}.`,
    });
    form.reset();
  };

  return (
    <Card className="w-full max-w-lg mx-auto">
      <CardHeader>
        <div className="flex items-center gap-2 mb-2">
          <PackageCheck className="h-6 w-6 text-primary" />
          <CardTitle>Log Bottle Collection</CardTitle>
        </div>
        <CardDescription>
          Enter the number of bottles collected from a user. 1 bottle = 1 point.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="userId"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Select User</FormLabel>
                  <Select
                    onValueChange={field.onChange}
                    defaultValue={field.value}
                  >
                    <FormControl>
                      <SelectTrigger>
                        <UserIcon className="mr-2 h-4 w-4 text-muted-foreground" />
                        <SelectValue placeholder="Select a user to credit points" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {users.map((user) => (
                        <SelectItem key={user.id} value={user.id}>
                          {user.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="bottles"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Number of Bottles</FormLabel>
                  <FormControl>
                    <Input type="number" placeholder="e.g., 50" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" className="w-full">
              Submit Collection
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
