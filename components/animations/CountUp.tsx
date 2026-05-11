'use client';

import { useEffect, useState } from 'react';

interface CountUpProps {
  start?: number;
  end: number;
  duration?: number;
  suffix?: string;
}

export default function CountUp({ start = 0, end, duration = 2000, suffix = '' }: CountUpProps) {
  const [count, setCount] = useState(start);

  useEffect(() => {
    let startTime: number | null = null;

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      setCount(Math.floor(start + (end - start) * progress));

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [start, end, duration]);

  return <span>{count}{suffix}</span>;
}
