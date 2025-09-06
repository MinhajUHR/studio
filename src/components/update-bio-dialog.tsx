
"use client";

import { useEffect, useState, ChangeEvent } from "react";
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
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { Loader2, Upload } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";

const bioSchema = z.object({
  username: z.string().min(2, "Username must be at least 2 characters."),
  mobile: z.string().min(10, "Please enter a valid mobile number."),
  address: z.string().optional(),
  picture: z.string().optional(),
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
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  const form = useForm<BioFormValues>({
    resolver: zodResolver(bioSchema),
    defaultValues: {
      username: "",
      mobile: "",
      address: "",
      picture: "",
    },
  });

  useEffect(() => {
    if (isOpen) {
      const signedUpUser = localStorage.getItem("signedUpUser");
      if (signedUpUser) {
        const userData = JSON.parse(signedUpUser);
        form.reset({
          username: userData.uniqueDisplayName || userData.signedUpUsername || "",
          mobile: userData.mobile || "",
          address: userData.address || "",
          picture: userData.picture || "",
        });
        setImagePreview(userData.picture || null);
      }
    }
  }, [isOpen, form]);

  const handlePictureUpload = (
    e: ChangeEvent<HTMLInputElement>,
    fieldChange: (value: string) => void
  ) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const dataUrl = reader.result as string;
        setImagePreview(dataUrl);
        fieldChange(dataUrl);
      };
      reader.readAsDataURL(file);
    }
  };

  const onSubmit = (data: BioFormValues) => {
    setIsLoading(true);
    setTimeout(() => {
      const signedUpUser = localStorage.getItem("signedUpUser");
      const existingData = signedUpUser ? JSON.parse(signedUpUser) : {};

      const updatedData = {
        ...existingData,
        uniqueDisplayName: data.username,
        mobile: data.mobile,
        address: data.address,
        picture: data.picture,
      };

      localStorage.setItem("signedUpUser", JSON.stringify(updatedData));

      toast({
        title: "Success",
        description: "Your bio has been updated.",
      });
      setIsLoading(false);
      setIsOpen(false);
      // Force a reload to update the avatar in the layout
      window.location.reload();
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
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="space-y-4 py-4"
          >
            <div className="flex flex-col items-center space-y-4">
              <Avatar className="h-24 w-24">
                <AvatarImage src={imagePreview || `https://i.pravatar.cc/150?u=${form.watch("username")}`} />
                <AvatarFallback>
                  {form.watch("username")?.[0]?.toUpperCase()}
                </AvatarFallback>
              </Avatar>
              <FormField
                control={form.control}
                name="picture"
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <Button asChild size="sm" variant="outline">
                        <Label htmlFor="picture-upload" className="cursor-pointer">
                          <Upload className="mr-2 h-4 w-4" />
                          Upload Picture
                          <Input
                            id="picture-upload"
                            type="file"
                            className="sr-only"
                            accept="image/*"
                            onChange={(e) => handlePictureUpload(e, field.onChange)}
                          />
                        </Label>
                      </Button>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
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
                {isLoading && (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                )}
                {isLoading ? "Saving..." : "Save Changes"}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
