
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { Loader2 } from "lucide-react";
import { AnimatedNumber } from "./animated-number";
import { Alert, AlertDescription, AlertTitle } from "./ui/alert";
import { Terminal } from "lucide-react";

// Mock data for user points and today's value
const MOCK_USER_DATA = {
  points: 1572,
};
const MOCK_APP_DATA = {
  todaysValue: 0.05,
};

const MIN_WITHDRAWAL_AMOUNT = 20;

const withdrawalSchema = z.object({
  amount: z.coerce
    .number()
    .positive("Amount must be positive.")
    .min(MIN_WITHDRAWAL_AMOUNT, `Minimum withdrawal amount is ৳${MIN_WITHDRAWAL_AMOUNT}.`)
    .max(
      MOCK_USER_DATA.points * MOCK_APP_DATA.todaysValue,
      "Cannot withdraw more than your earnings."
    ),
  method: z.string().min(1, "Please select a withdrawal method."),
});

type WithdrawalFormValues = z.infer<typeof withdrawalSchema>;

interface WithdrawalDialogProps {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
}

export default function WithdrawalDialog({
  isOpen,
  setIsOpen,
}: WithdrawalDialogProps) {
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [totalEarnings, setTotalEarnings] = useState(0);

  const form = useForm<WithdrawalFormValues>({
    resolver: zodResolver(withdrawalSchema),
    defaultValues: {
      amount: '' as unknown as number,
      method: "",
    },
  });

  useEffect(() => {
    if (isOpen) {
      const earnings = MOCK_USER_DATA.points * MOCK_APP_DATA.todaysValue;
      setTotalEarnings(earnings);
      
      const schema = z.object({
        amount: z.coerce
          .number()
          .positive("Amount must be positive.")
          .min(MIN_WITHDRAWAL_AMOUNT, `Minimum withdrawal amount is ৳${MIN_WITHDRAWAL_AMOUNT}.`)
          .max(earnings, "Cannot withdraw more than your earnings."),
        method: z.string().min(1, "Please select a withdrawal method."),
      });

      form.reset({
        amount: '' as unknown as number,
        method: '',
      });

      // @ts-ignore
      form.resolver = zodResolver(schema);

    }
  }, [isOpen, form]);

  const onSubmit = (data: WithdrawalFormValues) => {
    setIsLoading(true);
    console.log("Withdrawal Request:", data);

    setTimeout(() => {
      toast({
        title: "Withdrawal Successful",
        description: `Your request to withdraw ৳${data.amount.toFixed(2)} has been processed.`,
      });
      setIsLoading(false);
      setIsOpen(false);
    }, 1500);
  };

  const canWithdraw = totalEarnings >= MIN_WITHDRAWAL_AMOUNT;

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Withdraw Earnings</DialogTitle>
          <DialogDescription>
            Transfer your earnings to your preferred account.
          </DialogDescription>
        </DialogHeader>
        <div className="py-4 space-y-4">
            <div className="p-4 rounded-lg bg-secondary text-center">
                <div className="text-sm text-secondary-foreground font-medium">Your Total Earnings</div>
                <div className="text-3xl font-bold font-headline text-primary">
                    <AnimatedNumber value={totalEarnings} prefix="৳" />
                </div>
            </div>
          
          {!canWithdraw ? (
             <Alert>
                <Terminal className="h-4 w-4" />
                <AlertTitle>Withdrawal Requirement</AlertTitle>
                <AlertDescription>
                  You need at least ৳{MIN_WITHDRAWAL_AMOUNT} in earnings to make a withdrawal request.
                </AlertDescription>
            </Alert>
          ) : (
            <Form {...form}>
              <form
                onSubmit={form.handleSubmit(onSubmit)}
                className="space-y-4"
              >
                <FormField
                  control={form.control}
                  name="amount"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Amount</FormLabel>
                      <FormControl>
                        <Input type="number" step="0.01" placeholder="e.g., 50.00" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="method"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Withdrawal Method</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                              <SelectTrigger>
                                  <SelectValue placeholder="Select a method" />
                              </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                              <SelectItem value="bkash">bKash</SelectItem>
                              <SelectItem value="nagad">Nagad</SelectItem>
                              <SelectItem value="bank">Bank Transfer</SelectItem>
                          </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <DialogFooter>
                  <Button type="submit" disabled={isLoading}>
                    {isLoading && (
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    )}
                    {isLoading ? "Processing..." : "Withdraw"}
                  </Button>
                </DialogFooter>
              </form>
            </Form>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
