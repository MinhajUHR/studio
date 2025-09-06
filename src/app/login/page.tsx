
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
import { getAllUsers } from "@/lib/data";

export default function LoginPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    const allUsers = await getAllUsers();
    
    // Find user by their login username and password
    const foundUser = allUsers.find(
      (u) => u.loginUsername === username && u.password === password
    );

    if (foundUser) {
        // Determine role (for this app, only 'user' and 'delivery' for now, admin has separate login)
        // A more robust system would have the role on the user object.
        const role = username === 'delivery' ? 'delivery' : 'user';

        // In a real app, you'd set a session cookie or token.
        // For this demo, we'll use localStorage.
        localStorage.setItem("userRole", role);
        localStorage.setItem("loggedInUserId", foundUser.id);
        
        router.push("/dashboard");

    } else if (username === "admin" && password === "adminpass") {
        router.push('/admin/login');
    }
    else {
      toast({
        title: "Login Failed",
        description: "Invalid username or password.",
        variant: "destructive",
      });
      setIsLoading(false);
    }
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-4 bg-background">
      <Card className="w-full max-w-sm">
        <CardHeader className="text-center">
          <div className="flex justify-center items-center mb-4">
            <Recycle className="h-12 w-12 text-primary" />
          </div>
          <CardTitle className="text-3xl font-bold font-headline text-primary">
            বাঁচো
          </CardTitle>
          <CardDescription>
            Welcome back! Please log in to your account.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleLogin}>
            <div className="grid w-full items-center gap-4">
              <div className="flex flex-col space-y-1.5">
                <Label htmlFor="username">Username</Label>
                <Input
                  id="username"
                  placeholder="e.g., user"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                />
              </div>
              <div className="flex flex-col space-y-1.5">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="e.g., userpass"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
            </div>
            <Button type="submit" className="w-full mt-6" disabled={isLoading}>
              {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {isLoading ? "Logging in..." : "Login"}
            </Button>
          </form>
        </CardContent>
        <CardFooter className="flex flex-col text-center text-sm gap-2">
          <p>
            Don't have an account?{" "}
            <Link href="/signup" className="underline text-primary">
              Sign up
            </Link>
          </p>
           <p>
             <Link href="/welcome" className="underline text-xs">
                Back to portal selection
             </Link>
           </p>
          <p className="text-xs text-muted-foreground mt-4">
            Try: user/userpass, delivery/deliverypass
          </p>
        </CardFooter>
      </Card>
    </main>
  );
}
