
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
import { RadioGroup, RadioGroupItem } from "./ui/radio-group";

// Mock data for user points and today's value
const MOCK_USER_DATA = {
  points: 1572,
};
const MOCK_APP_DATA = {
  todaysValue: 0.05,
};

const MIN_WITHDRAWAL_AMOUNT = 20;

const baseSchema = z.object({
  amount: z.coerce
    .number()
    .positive("Amount must be positive.")
    .min(MIN_WITHDRAWAL_AMOUNT, `Minimum withdrawal amount is ৳${MIN_WITHDRAWAL_AMOUNT}.`)
    .max(
      MOCK_USER_DATA.points * MOCK_APP_DATA.todaysValue,
      "Cannot withdraw more than your earnings."
    ),
  method: z.string().min(1, "Please select a withdrawal method."),
  bkashNumber: z.string().optional(),
  bkashNumberSource: z.enum(["bio", "other"]).optional(),
  nagadNumber: z.string().optional(),
  nagadNumberSource: z.enum(["bio", "other"]).optional(),
  bankName: z.string().optional(),
  branchName: z.string().optional(),
  accountNumber: z.string().optional(),
});

const withdrawalSchema = baseSchema.superRefine((data, ctx) => {
    if (data.method === "bkash") {
      if (!data.bkashNumberSource) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: "Please select a bKash number source.",
          path: ["bkashNumberSource"],
        });
      }
      if (!data.bkashNumber || data.bkashNumber.length < 11) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: "Please enter a valid bKash number.",
          path: ["bkashNumber"],
        });
      }
    }
    if (data.method === "nagad") {
       if (!data.nagadNumberSource) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: "Please select a Nagad number source.",
          path: ["nagadNumberSource"],
        });
      }
      if (!data.nagadNumber || data.nagadNumber.length < 11) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: "Please enter a valid Nagad number.",
          path: ["nagadNumber"],
        });
      }
    }
    if (data.method === 'bank') {
      if (!data.bankName) {
        ctx.addIssue({ code: z.ZodIssueCode.custom, message: 'Bank name is required.', path: ['bankName'] });
      }
      if (!data.branchName) {
        ctx.addIssue({ code: z.ZodIssueCode.custom, message: 'Branch name is required.', path: ['branchName'] });
      }
      if (!data.accountNumber) {
        ctx.addIssue({ code: z.ZodIssueCode.custom, message: 'Account number is required.', path: ['accountNumber'] });
      }
    }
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
      bkashNumber: "",
      bkashNumberSource: undefined,
      nagadNumber: "",
      nagadNumberSource: undefined,
      bankName: "",
      branchName: "",
      accountNumber: "",
    },
  });

  const selectedMethod = form.watch("method");

  useEffect(() => {
    if (isOpen) {
      const earnings = MOCK_USER_DATA.points * MOCK_APP_DATA.todaysValue;
      setTotalEarnings(earnings);
      
      const dynamicSchema = baseSchema.superRefine((data, ctx) => {
        if (data.method === "bkash") {
           if (!data.bkashNumberSource) {
             ctx.addIssue({ code: z.ZodIssueCode.custom, message: "Please select a bKash number source.", path: ["bkashNumberSource"] });
           }
           if (!data.bkashNumber || data.bkashNumber.length < 11) {
             ctx.addIssue({ code: z.ZodIssueCode.custom, message: "Please enter a valid bKash number.", path: ["bkashNumber"] });
           }
        }
        if (data.method === "nagad") {
           if (!data.nagadNumberSource) {
             ctx.addIssue({ code: z.ZodIssueCode.custom, message: "Please select a Nagad number source.", path: ["nagadNumberSource"] });
           }
           if (!data.nagadNumber || data.nagadNumber.length < 11) {
             ctx.addIssue({ code: z.ZodIssueCode.custom, message: "Please enter a valid Nagad number.", path: ["nagadNumber"] });
           }
        }
        if (data.method === 'bank') {
            if (!data.bankName) {
                ctx.addIssue({ code: z.ZodIssueCode.custom, message: 'Bank name is required.', path: ['bankName'] });
            }
            if (!data.branchName) {
                ctx.addIssue({ code: z.ZodIssueCode.custom, message: 'Branch name is required.', path: ['branchName'] });
            }
            if (!data.accountNumber) {
                ctx.addIssue({ code: z.ZodIssueCode.custom, message: 'Account number is required.', path: ['accountNumber'] });
            }
        }
        if (data.amount > earnings) {
            ctx.addIssue({
                code: z.ZodIssueCode.custom,
                message: "Cannot withdraw more than your earnings.",
                path: ["amount"],
            });
        }
      });

      form.reset({
        amount: '' as unknown as number,
        method: '',
        bkashNumber: '',
        bkashNumberSource: undefined,
        nagadNumber: "",
        nagadNumberSource: undefined,
        bankName: "",
        branchName: "",
        accountNumber: "",
      });

      // @ts-ignore
      form.resolver = zodResolver(dynamicSchema);

    }
  }, [isOpen, form]);
  
  const handleNumberSourceChange = (value: "bio" | "other", type: "bkash" | "nagad") => {
    const fieldSource = type === 'bkash' ? 'bkashNumberSource' : 'nagadNumberSource';
    const fieldNumber = type === 'bkash' ? 'bkashNumber' : 'nagadNumber';
    
    form.setValue(fieldSource, value);
    if(value === 'bio') {
        const signedUpUser = localStorage.getItem("signedUpUser");
        if (signedUpUser) {
            const userData = JSON.parse(signedUpUser);
            form.setValue(fieldNumber, userData.mobile || "");
        }
    } else {
        form.setValue(fieldNumber, "");
    }
  }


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
                      <Select onValueChange={(value) => {
                          field.onChange(value);
                          form.setValue('bkashNumberSource', undefined);
                          form.setValue('bkashNumber', '');
                          form.setValue('nagadNumberSource', undefined);
                          form.setValue('nagadNumber', '');
                          form.setValue('bankName', '');
                          form.setValue('branchName', '');
                          form.setValue('accountNumber', '');
                          form.clearErrors(['bkashNumber', 'bkashNumberSource', 'nagadNumber', 'nagadNumberSource', 'bankName', 'branchName', 'accountNumber']);
                      }} defaultValue={field.value}>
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
                
                {selectedMethod === 'bkash' && (
                  <div className="p-4 border rounded-md space-y-4 animate-in fade-in-50">
                     <FormField
                      control={form.control}
                      name="bkashNumberSource"
                      render={({ field }) => (
                        <FormItem className="space-y-3">
                          <FormLabel>bKash Number Source</FormLabel>
                           <FormControl>
                            <RadioGroup
                              onValueChange={(value: "bio" | "other") => handleNumberSourceChange(value, "bkash")}
                              defaultValue={field.value}
                              className="flex flex-col space-y-1"
                            >
                              <FormItem className="flex items-center space-x-3 space-y-0">
                                <FormControl>
                                  <RadioGroupItem value="bio" />
                                </FormControl>
                                <FormLabel className="font-normal">
                                  Use number from my bio
                                </FormLabel>
                              </FormItem>
                              <FormItem className="flex items-center space-x-3 space-y-0">
                                <FormControl>
                                  <RadioGroupItem value="other" />
                                </FormControl>
                                <FormLabel className="font-normal">
                                   Use another number
                                </FormLabel>
                              </FormItem>
                            </RadioGroup>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    {form.watch("bkashNumberSource") && (
                      <FormField
                        control={form.control}
                        name="bkashNumber"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>bKash Mobile Number</FormLabel>
                            <FormControl>
                              <Input 
                                placeholder="Enter bKash number" 
                                {...field} 
                                readOnly={form.watch("bkashNumberSource") === 'bio'}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    )}
                  </div>
                )}
                 
                 {selectedMethod === 'nagad' && (
                  <div className="p-4 border rounded-md space-y-4 animate-in fade-in-50">
                     <FormField
                      control={form.control}
                      name="nagadNumberSource"
                      render={({ field }) => (
                        <FormItem className="space-y-3">
                          <FormLabel>Nagad Number Source</FormLabel>
                           <FormControl>
                            <RadioGroup
                              onValueChange={(value: "bio" | "other") => handleNumberSourceChange(value, "nagad")}
                              defaultValue={field.value}
                              className="flex flex-col space-y-1"
                            >
                              <FormItem className="flex items-center space-x-3 space-y-0">
                                <FormControl>
                                  <RadioGroupItem value="bio" />
                                </FormControl>
                                <FormLabel className="font-normal">
                                  Use number from my bio
                                </FormLabel>
                              </FormItem>
                              <FormItem className="flex items-center space-x-3 space-y-0">
                                <FormControl>
                                  <RadioGroupItem value="other" />
                                </FormControl>
                                <FormLabel className="font-normal">
                                   Use another number
                                </FormLabel>
                              </FormItem>
                            </RadioGroup>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    {form.watch("nagadNumberSource") && (
                      <FormField
                        control={form.control}
                        name="nagadNumber"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Nagad Mobile Number</FormLabel>
                            <FormControl>
                              <Input 
                                placeholder="Enter Nagad number" 
                                {...field} 
                                readOnly={form.watch("nagadNumberSource") === 'bio'}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    )}
                  </div>
                )}
                 
                 {selectedMethod === 'bank' && (
                  <div className="p-4 border rounded-md space-y-4 animate-in fade-in-50">
                    <FormField
                      control={form.control}
                      name="bankName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Bank Name</FormLabel>
                          <FormControl>
                            <Input placeholder="e.g., City Bank" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="branchName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Branch Name</FormLabel>
                          <FormControl>
                            <Input placeholder="e.g., Gulshan Avenue" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="accountNumber"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Account Number</FormLabel>
                          <FormControl>
                            <Input placeholder="Enter your account number" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                )}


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
