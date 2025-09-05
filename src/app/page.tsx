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
    <main className="flex min-h-screen flex-col items-center justify-center bg-black p-4 overflow-hidden">
      <div className="flex flex-col items-center justify-center text-center text-white space-y-2">
        <div
          className={`
            transition-all duration-1000 ease-out
            ${show ? 'scale-100 opacity-100' : 'scale-0 opacity-0'}
          `}
        >
          <h1 className="text-6xl md:text-8xl font-bold font-headline tracking-widest uppercase">
            Baccho
          </h1>
        </div>
        <div
          className={`
            transition-all duration-1000 ease-in-out delay-500
            ${show ? 'translate-y-0 opacity-100' : '-translate-y-10 opacity-0'}
          `}
        >
          <h2 className="text-4xl md:text-6xl font-headline font-bold text-primary">
            বাঁচো
          </h2>
        </div>
        <div
          className={`
            transition-opacity duration-1000 ease-in delay-1000
            ${show ? 'opacity-100' : 'opacity-0'}
          `}
        >
          <p className="text-lg md:text-xl text-gray-300 font-sans tracking-wide">
            Save the Nature
          </p>
        </div>
      </div>
    </main>
  );
}
