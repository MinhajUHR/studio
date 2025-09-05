"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { Recycle } from "lucide-react";

export default function SplashPage() {
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => {
      router.push("/login");
    }, 2500);

    return () => clearTimeout(timer);
  }, [router]);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-background p-4">
      <div className="flex flex-col items-center gap-4 animate-in fade-in-50 zoom-in-95 duration-1000">
        <div className="relative">
           <Recycle className="h-20 w-20 text-primary animate-spin-slow" />
        </div>
        <div className="text-center">
          <h1 className="text-4xl font-headline font-bold text-primary">বাঁচো</h1>
          <p className="text-muted-foreground">
            An Eco-Friendly Recycling Initiative
          </p>
        </div>
      </div>
    </main>
  );
}
