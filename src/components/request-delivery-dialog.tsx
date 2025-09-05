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
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { Loader2, Star } from "lucide-react";
import { Checkbox } from "./ui/checkbox";

// Mock data
const MOCK_USER_DATA = {
  points: 1572,
};

const BOTTLE_SIZES = [
  { id: "250ml", label: "250ml" },
  { id: "500ml", label: "500ml" },
  { id: "1l", label: "1L" },
  { id: "2l", label: "2L" },
  { id: "5l", label: "5L" },
  { id: "8l", label: "8L" },
];

const deliverySchema = z.object({
  address: z.string().min(5, "Please enter a valid address."),
  bottleSizes: z
    .array(z.string())
    .refine((value) => value.some((item) => item), {
      message: "You have to select at least one bottle size.",
    }),
});

type DeliveryFormValues = z.infer<typeof deliverySchema>;

interface RequestDeliveryDialogProps {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
}

export default function RequestDeliveryDialog({
  isOpen,
  setIsOpen,
}: RequestDeliveryDialogProps) {
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [userPoints] = useState(MOCK_USER_DATA.points);

  const form = useForm<DeliveryFormValues>({
    resolver: zodResolver(deliverySchema),
    defaultValues: {
      address: "",
      bottleSizes: [],
    },
  });

  useEffect(() => {
    if (isOpen) {
      const signedUpUser = localStorage.getItem("signedUpUser");
      if (signedUpUser) {
        const userData = JSON.parse(signedUpUser);
        form.reset({
          address: userData.address || "",
          bottleSizes: [],
        });
      }
    }
  }, [isOpen, form]);

  const onSubmit = (data: DeliveryFormValues) => {
    setIsLoading(true);
    console.log("Delivery Request:", data);

    setTimeout(() => {
      toast({
        title: "Delivery Request Submitted",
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
          <DialogTitle>Request a Delivery Pickup</DialogTitle>
          <DialogDescription>
            Schedule a pickup for your collected bottles. Our agent will collect
            them from your address.
          </DialogDescription>
        </DialogHeader>
        <div className="py-4 space-y-4">
          <div className="p-4 rounded-lg bg-secondary text-center">
            <div className="text-sm text-secondary-foreground font-medium">
              Your available bottles for collection
            </div>
            <div className="text-3xl font-bold font-headline text-primary flex items-center justify-center gap-2">
              {userPoints.toLocaleString()} <Star className="h-6 w-6" />
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              (Minimum 10 bottles required for delivery)
            </p>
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
                      <Input
                        placeholder="Confirm your pickup address"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="bottleSizes"
                render={() => (
                  <FormItem>
                    <div className="mb-4">
                      <FormLabel className="text-base">Bottle Sizes</FormLabel>
                      <FormDescription>
                        Select the sizes of bottles you are returning.
                      </FormDescription>
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                    {BOTTLE_SIZES.map((item) => (
                      <FormField
                        key={item.id}
                        control={form.control}
                        name="bottleSizes"
                        render={({ field }) => {
                          return (
                            <FormItem
                              key={item.id}
                              className="flex flex-row items-start space-x-3 space-y-0"
                            >
                              <FormControl>
                                <Checkbox
                                  checked={field.value?.includes(item.id)}
                                  onCheckedChange={(checked) => {
                                    return checked
                                      ? field.onChange([
                                          ...field.value,
                                          item.id,
                                        ])
                                      : field.onChange(
                                          field.value?.filter(
                                            (value) => value !== item.id
                                          )
                                        );
                                  }}
                                />
                              </FormControl>
                              <FormLabel className="font-normal">
                                {item.label}
                              </FormLabel>
                            </FormItem>
                          );
                        }}
                      />
                    ))}
                    </div>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <DialogFooter>
                <Button
                  type="submit"
                  disabled={isLoading || userPoints < 10}
                  className="w-full"
                >
                  {isLoading && (
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  )}
                  {isLoading ? "Submitting..." : "Request for Delivery"}
                </Button>
              </DialogFooter>
              {userPoints < 10 && (
                <p className="text-center text-sm text-destructive">
                  You need at least 10 bottles to request a delivery.
                </p>
              )}
            </form>
          </Form>
        </div>
      </DialogContent>
    </Dialog>
  );
}
