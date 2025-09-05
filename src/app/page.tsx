"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { Recycle } from "lucide-react";

export default function SplashPage() {
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => {
      router.push("/login");
    }, 3000);

    return () => clearTimeout(timer);
  }, [router]);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-background text-foreground p-4">
      <div className="text-center flex flex-col items-center">
        <div className="relative mb-6">
          <Recycle className="h-20 w-20 text-primary opacity-0 animate-scale-in" style={{ animationDelay: "0.2s" }}/>
          <div className="sec-loading absolute -top-8 -left-8" style={{ animationDelay: '0.5s' }}>
            <div className="one"></div>
            <div className="two"></div>
            <div className="three"></div>
          </div>
        </div>

        <h1
          className="text-7xl md:text-8xl font-bold font-headline text-foreground opacity-0 animate-fade-in"
          style={{ animationDelay: "1.0s" }}
        >
          বাঁচো
        </h1>
        <p
          className="mt-2 text-lg md:text-xl text-muted-foreground opacity-0 animate-fade-in"
          style={{ animationDelay: "1.5s" }}
        >
          An Eco-Friendly Recycling Initiative
        </p>
      </div>
    </main>
  );
}
