"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function SplashPage() {
  const router = useRouter();

  useEffect(() => {
    const navigationTimer = setTimeout(() => {
      router.push("/login");
    }, 3000); // Navigate after 3 seconds

    return () => {
      clearTimeout(navigationTimer);
    };
  }, [router]);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-black p-4 overflow-hidden">
       <div className="sec-loading">
        <div className="one"></div>
      </div>
    </main>
  );
}
