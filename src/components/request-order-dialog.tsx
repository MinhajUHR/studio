"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { Loader2, Star } from "lucide-react";

// Mock data
const MOCK_USER_DATA = {
  points: 1572,
};

const orderSchema = z.object({
  address: z.string().min(5, "Please enter a valid address."),
});

type OrderFormValues = z.infer<typeof orderSchema>;

interface RequestOrderDialogProps {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
}

export default function RequestOrderDialog({
  isOpen,
  setIsOpen,
}: RequestOrderDialogProps) {
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [userPoints] = useState(MOCK_USER_DATA.points);

  const form = useForm<OrderFormValues>({
    resolver: zodResolver(orderSchema),
    defaultValues: {
      address: "",
    },
  });

  useEffect(() => {
    if (isOpen) {
      const signedUpUser = localStorage.getItem("signedUpUser");
      if (signedUpUser) {
        const userData = JSON.parse(signedUpUser);
        form.reset({
          address: userData.address || "",
        });
      }
    }
  }, [isOpen, form]);

  const onSubmit = (data: OrderFormValues) => {
    setIsLoading(true);
    console.log("Order Request:", data);

    setTimeout(() => {
      toast({
        title: "Order Request Submitted",
        description: `We've received your request. A delivery agent will be in touch shortly to confirm pickup from: ${data.address}`,
      });
      setIsLoading(false);
      setIsOpen(false);
    }, 1500);
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Request an Order Pickup</DialogTitle>
          <DialogDescription>
            Schedule a pickup for your collected bottles. Our agent will collect them from your address.
          </DialogDescription>
        </DialogHeader>
        <div className="py-4 space-y-4">
            <div className="p-4 rounded-lg bg-secondary text-center">
                <div className="text-sm text-secondary-foreground font-medium">Your available points for collection</div>
                <div className="text-3xl font-bold font-headline text-primary flex items-center justify-center gap-2">
                    {userPoints.toLocaleString()} <Star className="h-6 w-6" />
                </div>
            </div>
          <Form {...form}>
            <form
              onSubmit={form.handleSubmit(onSubmit)}
              className="space-y-4"
            >
              <FormField
                control={form.control}
                name="address"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Pickup Address</FormLabel>
                    <FormControl>
                      <Input placeholder="Confirm your pickup address" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <DialogFooter>
                <Button type="submit" disabled={isLoading || !form.formState.isValid || userPoints < 10}>
                  {isLoading && (
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  )}
                  {isLoading ? "Submitting..." : "Submit Request"}
                </Button>
              </DialogFooter>
               {userPoints < 10 && (
                <p className="text-center text-sm text-destructive">You need at least 10 points to request an order.</p>
              )}
            </form>
          </Form>
        </div>
      </DialogContent>
    </Dialog>
  );
}
