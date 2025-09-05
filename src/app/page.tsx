"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function SplashPage() {
  const router = useRouter();
  const [show, setShow] = useState(false);

  useEffect(() => {
    const sequenceTimer = setTimeout(() => {
      setShow(true);
    }, 100); // Small delay to trigger animation

    const navigationTimer = setTimeout(() => {
      router.push("/login");
    }, 3000); // Navigate after 3 seconds

    return () => {
      clearTimeout(sequenceTimer);
      clearTimeout(navigationTimer);
    };
  }, [router]);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-background p-4 overflow-hidden">
      <div className="flex flex-col items-center justify-center text-center space-y-2">
        <div
          className={`
            transition-all duration-1000 ease-out
            ${show ? 'scale-100 opacity-100' : 'scale-0 opacity-0'}
          `}
        >
          <h1 className="text-6xl md:text-8xl font-headline font-bold text-primary">
            বাঁচো
          </h1>
        </div>
        <div
          className={`
            transition-opacity duration-1000 ease-in delay-1000
            ${show ? 'opacity-100' : 'opacity-0'}
          `}
        >
          <p className="text-lg md:text-xl text-foreground/80 font-sans tracking-wide">
            Save the Nature
          </p>
        </div>
      </div>
    </main>
  );
}
