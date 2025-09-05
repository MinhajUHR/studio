"use client";

import { useState, useEffect } from "react";
import { Skeleton } from "./ui/skeleton";

export function AnimatedNumber({
  value,
  duration = 1000,
  decimals = 2,
  prefix = "",
  suffix = "",
}: {
  value: number;
  duration?: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
}) {
  const [displayValue, setDisplayValue] = useState<number | null>(null);

  useEffect(() => {
    let startValue = displayValue ?? 0;
    const endValue = value;

    if (endValue === displayValue) return;

    let startTime: number | null = null;
    let animationFrameId: number;

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const elapsedTime = timestamp - startTime;
      const progress = Math.min(elapsedTime / duration, 1);

      const newDisplayValue = startValue + (endValue - startValue) * progress;
      setDisplayValue(newDisplayValue);

      if (progress < 1) {
        animationFrameId = requestAnimationFrame(animate);
      }
    };

    animationFrameId = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(animationFrameId);
  }, [value, duration]);

  if (displayValue === null) {
    return <Skeleton className="h-8 w-24 inline-block" />;
  }

  return (
    <span className="transition-all">
      <span className="text-accent">{prefix}</span>
      {displayValue.toFixed(decimals)}
      <span>{suffix}</span>
    </span>
  );
}
