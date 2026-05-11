"use client";

import React, { useRef, useEffect, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface StatsCounterProps {
  value: number;
  suffix?: string;
  label: string;
  description?: string;
  duration?: number;
}

export default function StatsCounter({
  value,
  suffix = "",
  label,
  description,
  duration = 2.5,
}: StatsCounterProps) {
  const counterRef = useRef<HTMLSpanElement>(null);
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    const element = counterRef.current;
    if (!element) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        element,
        { textContent: "0" },
        {
          textContent: value.toString(),
          duration,
          ease: "power2.out",
          snap: { textContent: 1 },
          scrollTrigger: {
            trigger: element,
            start: "top 90%",
            toggleActions: "play none none none",
          },
          onUpdate: function () {
            const currentValue = Math.round(
              parseFloat(element.textContent || "0")
            );
            setDisplayValue(currentValue);
          },
        }
      );
    }, element);

    return () => ctx.revert();
  }, [value, duration]);

  return (
    <div className="text-center p-6">
      <div className="flex items-baseline justify-center gap-1">
        <span
          ref={counterRef}
          className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary"
        >
          0
        </span>
        {suffix && (
          <span className="text-3xl md:text-4xl font-bold text-primary">
            {suffix}
          </span>
        )}
      </div>
      <p className="mt-2 text-lg font-semibold text-text-primary">{label}</p>
      {description && (
        <p className="mt-1 text-sm text-text-secondary max-w-[200px] mx-auto leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
}