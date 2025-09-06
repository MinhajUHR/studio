
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Leaf } from "lucide-react";

export default function SplashPage() {
  const router = useRouter();
  const [stage, setStage] = useState(0);

  useEffect(() => {
    const timers = [
      setTimeout(() => setStage(1), 500), // "বাঁচো" appears
      setTimeout(() => setStage(2), 1200), // Icon and subtitle appear
      setTimeout(() => router.push("/welcome"), 3000), // Navigate
    ];

    return () => {
      timers.forEach(clearTimeout);
    };
  }, [router]);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-black p-4 overflow-hidden">
      {/* Use the custom loader */}
      {stage === 0 && (
         <div className="sec-loading">
            <div className="one"></div>
         </div>
      )}

      {/* Animated content */}
      <div
        className={`flex flex-col items-center justify-center transition-opacity duration-1000 ${
          stage > 0 ? "opacity-100" : "opacity-0"
        }`}
      >
        {/* Main title "বাঁচো" */}
        <h1
          className={`text-6xl md:text-8xl font-bold text-primary transition-transform duration-700 ease-out ${
            stage >= 1 ? 'animate-expand opacity-100' : 'opacity-0 scale-0'
          }`}
        >
          বাঁচো
        </h1>

        {/* Icon and Subtitle Container */}
        <div
          className={`flex flex-col items-center transition-all duration-700 ease-in-out ${
            stage >= 2 ? "opacity-100 " : "opacity-0"
          }`}
        >
          <Leaf className="h-12 w-12 text-primary my-4" />
          <p className="text-xl text-white">Save the Nature</p>
        </div>
      </div>

       <style jsx>{`
        @keyframes expand {
          from {
            transform: scale(0);
            opacity: 0;
          }
          to {
            transform: scale(1);
            opacity: 1;
          }
        }
        .animate-expand {
          animation: expand 0.7s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards;
        }
      `}</style>
    </main>
  );
}
