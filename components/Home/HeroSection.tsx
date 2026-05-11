"use client";

import React, { useRef, useEffect } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ArrowRight, ChevronDown } from "lucide-react";
import { heroData } from "@/lib/data/home/hero";
import Button from "@/components/ui/Button";
import ParallaxSection from "@/components/animations/ParallaxSection";

export default function HeroSection() {
  const heroRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const descriptionRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const scrollIndicatorRef = useRef<HTMLDivElement>(null);
  const accentLineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.fromTo(
        accentLineRef.current,
        { width: 0, opacity: 0 },
        { width: 64, opacity: 0.8, duration: 0.8 }
      )
        .fromTo(
          titleRef.current,
          { opacity: 0, y: 60 },
          { opacity: 1, y: 0, duration: 1.2 },
          "-=0.4"
        )
        .fromTo(
          subtitleRef.current,
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 1 },
          "-=0.6"
        )
        .fromTo(
          descriptionRef.current,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.9 },
          "-=0.5"
        )
        .fromTo(
          ctaRef.current,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.8 },
          "-=0.4"
        )
        .fromTo(
          scrollIndicatorRef.current,
          { opacity: 0 },
          { opacity: 1, duration: 0.6 },
          "-=0.3"
        );

      gsap.to(scrollIndicatorRef.current, {
        y: 8,
        duration: 1.5,
        repeat: -1,
        yoyo: true,
        ease: "power1.inOut",
        delay: 2,
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <ParallaxSection speed={0.3} className="w-full h-full">
          <Image
            src={heroData.backgroundImage}
            alt="Liceul Teoretic Anghel Saligny - Clădirea principală"
            fill
            priority
            className="object-cover scale-105"
            sizes="100vw"
            quality={90}
          />
        </ParallaxSection>
      </div>

      {/* Primary Overlay - depth */}
      <div className="absolute inset-0 z-[1] bg-gradient-to-b from-black/75 via-black/55 to-black/85" />

      {/* Secondary Overlay - vignette */}
      <div
        className="absolute inset-0 z-[1]"
        style={{
          background: "radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.5) 100%)",
        }}
      />

      {/* Subtle Grid Pattern */}
      <div
        className="absolute inset-0 z-[1] opacity-[0.04]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.3) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.3) 1px, transparent 1px)
          `,
          backgroundSize: "80px 80px",
        }}
      />

      {/* Content */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-32">
        {/* Gold accent line with animation */}
        <div className="flex justify-center mb-8">
          <div
            ref={accentLineRef}
            className="h-0.5 bg-accent opacity-80 rounded-full"
            style={{ width: 64 }}
          />
        </div>

        <h1
          ref={titleRef}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold text-white leading-[1.05] tracking-tight max-w-5xl mx-auto"
        >
          {heroData.title.split("\n").map((line: string, i: number) => (
            <span key={i}>
              <span className="text-white">{line}</span>
              {i < heroData.title.split("\n").length - 1 && <br />}
            </span>
          ))}
        </h1>

        <p
          ref={subtitleRef}
          className="mt-6 text-lg sm:text-xl md:text-2xl text-accent font-medium tracking-wide"
        >
          {heroData.subtitle}
        </p>

        <p
          ref={descriptionRef}
          className="mt-8 text-base sm:text-lg md:text-xl text-white/65 max-w-3xl mx-auto leading-relaxed font-light"
        >
          {heroData.description}
        </p>

        {/* CTA Buttons */}
        <div
          ref={ctaRef}
          className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Button
            href={heroData.primaryCta.href}
            variant="primary"
            size="lg"
            icon={<ArrowRight className="w-5 h-5" />}
            iconPosition="right"
            className="w-full sm:w-auto min-w-[200px] shadow-xl shadow-primary/20 hover:shadow-primary/30"
          >
            {heroData.primaryCta.label}
          </Button>
          <Button
            href={heroData.secondaryCta.href}
            variant="outline"
            size="lg"
            className="w-full sm:w-auto min-w-[200px] backdrop-blur-sm border-white/25 hover:border-white/40 hover:bg-white/10"
          >
            {heroData.secondaryCta.label}
          </Button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div
        ref={scrollIndicatorRef}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2"
      >
        <span className="text-white/40 text-xs uppercase tracking-[0.3em] font-medium">
          Derulați
        </span>
        <ChevronDown className="w-5 h-5 text-white/50" />
      </div>
    </section>
  );
}