"use client";

import React, { useRef, useEffect } from "react";
import Image from "next/image";
import { gsap } from "gsap";

export default function HeroSection() {
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.fromTo(
        titleRef.current,
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 1 }
      ).fromTo(
        subtitleRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.8 },
        "-=0.5"
      );
    });

    return () => ctx.revert();
  }, []);

  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/about/heroAbout.jpg"
          alt="Liceul Teoretic Anghel Saligny - Vedere aeriană"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/100 via-black/60 to-background/50" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <div className="w-12 h-1 bg-accent rounded-full mb-6" />
          <h1
            ref={titleRef}
            className="text-4xl sm:text-5xl md:text-6xl font-bold text-white leading-tight tracking-tight"
          >
            Povestea noastră
          </h1>
          <p
            ref={subtitleRef}
            className="mt-6 text-lg sm:text-xl text-white/70 leading-relaxed max-w-2xl"
          >
            De peste 50 de ani, Liceul Teoretic Anghel Saligny formează generații 
            de tineri pasionați, oferind o educație de calitate într-un mediu 
            academic modern și stimulativ.
          </p>
        </div>
      </div>
    </section>
  );
}