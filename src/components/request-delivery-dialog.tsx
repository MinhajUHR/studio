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
import { Loader2 } from "lucide-react";
import { getUserData } from "@/lib/data";


const BOTTLE_SIZES = [
  { id: "s250ml", label: "250ml" },
  { id: "s500ml", label: "500ml" },
  { id: "s1l", label: "1L" },
  { id: "s2l", label: "2L" },
  { id: "s5l", label: "5L" },
  { id: "s8l", label: "8L" },
] as const;

const deliverySchema = z.object({
  address: z.string().min(5, "Please enter a valid address."),
  bottles: z.record(z.coerce.number().min(0).default(0))
    .refine(
      (bottles) => {
        return Object.values(bottles).some((qty) => qty > 0);
      },
      {
        message: "You must enter a quantity for at least one bottle size.",
        path: ["bottles"],
      }
    )
    .refine(
      (bottles) => {
        const totalBottles = Object.values(bottles).reduce((sum, qty) => sum + qty, 0);
        return totalBottles >= 10;
      },
      {
        message: "The total number of bottles must be at least 10.",
        path: ["bottles"],
      }
    ),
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

  const form = useForm<DeliveryFormValues>({
    resolver: zodResolver(deliverySchema),
    defaultValues: {
      address: "",
      bottles: {
        s250ml: 0,
        s500ml: 0,
        s1l: 0,
        s2l: 0,
        s5l: 0,
        s8l: 0,
      }
    },
  });

  useEffect(() => {
    async function loadUserAddress() {
       const user = await getUserData();
       const signedUpUser = localStorage.getItem("signedUpUser");
       if (signedUpUser) {
         const userData = JSON.parse(signedUpUser);
         if (userData.address) {
            form.setValue("address", userData.address);
         }
       } else if(user.address) {
          form.setValue("address", user.address);
       }
    }
    if (isOpen) {
        loadUserAddress();
        form.reset({
          bottles: {
            s250ml: 0,
            s500ml: 0,
            s1l: 0,
            s2l: 0,
            s5l: 0,
            s8l: 0,
          }
        });
    }
  }, [isOpen, form]);

  const onSubmit = (data: DeliveryFormValues) => {
    setIsLoading(true);
    console.log("Delivery Request:", data);

    const totalBottles = Object.values(data.bottles).reduce((sum, qty) => sum + qty, 0);

    setTimeout(() => {
      toast({
        title: "Delivery Request Submitted",
        description: `We've received your request for ${totalBottles} bottles. A delivery agent will be in touch shortly to confirm pickup from: ${data.address}`,
      });
      setIsLoading(false);
      setIsOpen(false);
    }, 1500);
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Request a Delivery Pickup</DialogTitle>
          <DialogDescription>
            Schedule a pickup for your collected bottles. Our agent will collect
            them from your address. (Min. 10 bottles total)
          </DialogDescription>
        </DialogHeader>
        <div className="py-4 space-y-4">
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
              <FormItem>
                <div className="mb-4">
                  <FormLabel className="text-base">Bottle Sizes & Quantities</FormLabel>
                  <FormDescription>
                    Enter the number of bottles for each size.
                  </FormDescription>
                </div>
                <div className="grid grid-cols-2 gap-x-4 gap-y-3">
                  {BOTTLE_SIZES.map((item) => (
                    <FormField
                      key={item.id}
                      control={form.control}
                      name={`bottles.${item.id}`}
                      render={({ field }) => (
                        <FormItem className="space-y-1">
                          <FormLabel className="font-normal text-sm">{item.label}</FormLabel>
                          <FormControl>
                             <Input 
                               type="number" 
                               min="0"
                               placeholder="0"
                               {...field}
                               onChange={e => field.onChange(parseInt(e.target.value, 10) || 0)}
                             />
                          </FormControl>
                        </FormItem>
                      )}
                    />
                  ))}
                </div>
                <FormMessage>{form.formState.errors.bottles?.message || form.formState.errors.bottles?.root?.message}</FormMessage>
              </FormItem>

              <DialogFooter>
                <Button
                  type="submit"
                  disabled={isLoading}
                  className="w-full"
                >
                  {isLoading && (
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  )}
                  {isLoading ? "Submitting..." : "Request for Delivery"}
                </Button>
              </DialogFooter>
            </form>
          </Form>
        </div>
      </DialogContent>
    </Dialog>
  );
}
