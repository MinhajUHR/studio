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
import { Loader2 } from "lucide-react";

const bioSchema = z.object({
  username: z.string().min(2, "Username must be at least 2 characters."),
  mobile: z.string().min(10, "Please enter a valid mobile number."),
  address: z.string().optional(),
});

type BioFormValues = z.infer<typeof bioSchema>;

interface UpdateBioDialogProps {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
}

export default function UpdateBioDialog({
  isOpen,
  setIsOpen,
}: UpdateBioDialogProps) {
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<BioFormValues>({
    resolver: zodResolver(bioSchema),
    defaultValues: {
      username: "",
      mobile: "",
      address: "",
    },
  });

  useEffect(() => {
    if (isOpen) {
      const signedUpUser = localStorage.getItem("signedUpUser");
      if (signedUpUser) {
        const userData = JSON.parse(signedUpUser);
        form.reset({
          username: userData.signedUpUsername || "",
          mobile: userData.mobile || "",
          address: userData.address || "",
        });
      }
    }
  }, [isOpen, form]);

  const onSubmit = (data: BioFormValues) => {
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      const signedUpUser = localStorage.getItem("signedUpUser");
      const existingData = signedUpUser ? JSON.parse(signedUpUser) : {};
      
      const updatedData = {
        ...existingData,
        signedUpUsername: data.username,
        mobile: data.mobile,
        address: data.address,
      };

      localStorage.setItem("signedUpUser", JSON.stringify(updatedData));
      
      toast({
        title: "Success",
        description: "Your bio has been updated.",
      });
      setIsLoading(false);
      setIsOpen(false);
    }, 1000);
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Update Your Bio</DialogTitle>
          <DialogDescription>
            Make changes to your profile here. Click save when you're done.
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 py-4">
            <FormField
              control={form.control}
              name="username"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Username</FormLabel>
                  <FormControl>
                    <Input placeholder="Your username" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="mobile"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Mobile Number</FormLabel>
                  <FormControl>
                    <Input placeholder="Your mobile number" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="address"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Home Address</FormLabel>
                  <FormControl>
                    <Input placeholder="Your home address" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
             <DialogFooter>
                <Button type="submit" disabled={isLoading}>
                {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                {isLoading ? "Saving..." : "Save Changes"}
                </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
