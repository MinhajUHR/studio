
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Link from "next/link";
import { useToast } from "@/hooks/use-toast";
import { Loader2, Recycle } from "lucide-react";
import { addUser, getAllUsers } from "@/lib/data";

export default function SignupPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [username, setUsername] = useState("");
  const [mobile, setMobile] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    const users = await getAllUsers();
    const mobileExists = users.some(u => u.mobile === mobile);

    if (mobileExists) {
        toast({
            title: "Signup Failed",
            description: "This mobile number is already registered.",
            variant: "destructive",
        });
        setIsLoading(false);
        return;
    }

    const uniqueDisplayName = `${username}${Math.floor(100 + Math.random() * 900)}`;

    const newUser = {
      id: `user-${Date.now()}`,
      name: uniqueDisplayName, // The name shown in the dashboard
      loginUsername: username, // The name they use to log in
      password: password,
      mobile: mobile,
      address: "",
      points: 0,
      picture: ""
    };
    
    // In a real app, this would be an API call to register the user.
    await addUser(newUser);

    // We still use localStorage to manage the session for the demo
    localStorage.setItem(
      "signedUpUser",
      JSON.stringify({
        signedUpUsername: username, // The name they use to log in
        signedUpPassword: password,
        uniqueDisplayName: uniqueDisplayName,
        mobile: mobile,
        address: ""
      })
    );

    toast({
      title: "Signup Successful",
      description: `Your account for '${username}' has been created. You can now log in.`,
    });
    router.push("/login");
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-4 bg-background">
      <Card className="w-full max-w-sm">
        <CardHeader className="text-center">
          <div className="flex justify-center items-center mb-4">
            <Recycle className="h-12 w-12 text-primary" />
          </div>
          <CardTitle className="text-3xl font-bold font-headline text-primary">
            Create an Account
          </CardTitle>
          <CardDescription>Join our recycling community!</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSignup}>
            <div className="grid w-full items-center gap-4">
              <div className="flex flex-col space-y-1.5">
                <Label htmlFor="username">Username</Label>
                <Input
                  id="username"
                  placeholder="Choose a username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                />
              </div>
              <div className="flex flex-col space-y-1.5">
                <Label htmlFor="mobile">Mobile Number</Label>
                <Input
                  id="mobile"
                  placeholder="Enter your mobile number"
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value)}
                  required
                />
              </div>
              <div className="flex flex-col space-y-1.5">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="Create a strong password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
            </div>
            <Button type="submit" className="w-full mt-6" disabled={isLoading}>
              {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {isLoading ? "Creating Account..." : "Sign Up"}
            </Button>
          </form>
        </CardContent>
        <CardFooter className="flex justify-center text-sm">
          <p>
            Already have an account?{" "}
            <Link href="/login" className="underline text-primary">
              Log in
            </Link>
          </p>
        </CardFooter>
      </Card>
    </main>
  );
}
