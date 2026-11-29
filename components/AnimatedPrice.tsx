"use client";

import { useEffect, useRef } from "react";
import { animate, useMotionValue } from "framer-motion";
import { formatCurrency, type Language } from "@/lib/rental-data";

interface AnimatedPriceProps {
  value: number;
  lang: Language;
  className?: string;
}

export function AnimatedPrice({ value, lang, className = "" }: AnimatedPriceProps) {
  const spanRef = useRef<HTMLSpanElement>(null);
  const motionValue = useMotionValue(value);

  useEffect(() => {
    const controls = animate(motionValue, value, {
      duration: 0.3,
      ease: [0.4, 0, 0.2, 1],
      onUpdate: (latest) => {
        if (spanRef.current) {
          spanRef.current.textContent = formatCurrency(latest, lang);
        }
      },
    });

    return () => controls.stop();
  }, [value, lang, motionValue]);

  return (
    <span ref={spanRef} className={`font-mono tabular-nums ${className}`}>
      {formatCurrency(value, lang)}
    </span>
  );
}
