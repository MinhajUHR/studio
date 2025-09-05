"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function SplashPage() {
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => {
      router.push("/login");
    }, 3000);

    return () => clearTimeout(timer);
  }, [router]);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-black text-white p-4">
      <div className="text-center">
        <h1
          className="text-7xl md:text-9xl font-bold font-headline text-primary opacity-0 animate-scale-in"
          style={{ animationDelay: "0.2s" }}
        >
          Baccho
        </h1>
        <h2
          className="text-5xl md:text-7xl font-bold font-headline text-primary opacity-0 animate-fade-in"
          style={{ animationDelay: "1.0s" }}
        >
          বাঁচো
        </h2>
        <p
          className="mt-4 text-lg md:text-xl text-accent opacity-0 animate-fade-in"
          style={{ animationDelay: "1.8s" }}
        >
          Save the Nature
        </p>
      </div>
    </main>
  );
}
