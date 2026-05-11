"use client";

import React, { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cn } from "@/lib/utils";
import SectionTitle from "@/components/ui/SectionTitle";
import { historyTimeline, type HistoryEvent } from "@/lib/data/about/history";
import Image from "next/image";
gsap.registerPlugin(ScrollTrigger);

function TimelineItem({ event, index }: { event: HistoryEvent; index: number }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const yearRef = useRef<HTMLSpanElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const card = cardRef.current;
    const year = yearRef.current;
    const dot = dotRef.current;
    if (!container || !card) return;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: container,
        start: "top 80%",
        toggleActions: "play none none none",
      },
    });

    // Dot pops in
    tl.fromTo(
      dot,
      { scale: 0, opacity: 0 },
      { scale: 1, opacity: 1, duration: 0.5, ease: "back.out(2)" }
    )
      // Year slides in
      .fromTo(
        year,
        { opacity: 0, x: -20 },
        { opacity: 1, x: 0, duration: 0.6, ease: "power3.out" },
        "-=0.3"
      )
      // Card rises up
      .fromTo(
        card,
        { opacity: 0, y: 40, scale: 0.95 },
        { opacity: 1, y: 0, scale: 1, duration: 0.8, ease: "power3.out" },
        "-=0.4"
      );

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, [index]);

  return (
    <div ref={containerRef} className="relative pl-12 sm:pl-16 pb-14 last:pb-0 group/timeline">
      {/* Vertical line */}
      <div className="absolute left-[13px] sm:left-[17px] top-4 bottom-0 w-px last:hidden">
        <div className="absolute inset-0 bg-border" />
        {/* Gold progress fill on hover */}
        <div className="absolute inset-0 bg-accent/60 scale-y-0 group-hover/timeline:scale-y-100 transition-transform duration-700 origin-top" />
      </div>

      {/* Dot */}
      <div
        ref={dotRef}
        className="absolute left-[7px] sm:left-[11px] top-2.5 w-[14px] h-[14px] sm:w-[14px] sm:h-[14px]"
      >
        {/* Outer ring */}
        <div className="absolute inset-0 rounded-full bg-accent/10" />
        {/* Inner dot */}
        <div className="absolute inset-[3px] rounded-full bg-accent shadow-sm" />
        {/* Pulsing ring */}
        <div className="absolute -inset-1 rounded-full bg-accent/20 animate-pulse" />
        {/* Connection dot glow on hover */}
        <div className="absolute -inset-3 rounded-full bg-accent/5 opacity-0 group-hover/timeline:opacity-100 transition-opacity duration-500 blur-sm" />
      </div>

      {/* Year badge */}
      <span
        ref={yearRef}
        className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-accent mb-4 tracking-wide"
      >
        <span className="w-6 sm:w-8 h-px bg-accent/40" />
        {event.year}
      </span>

      {/* Card */}
      <div
        ref={cardRef}
        className="relative bg-white rounded-2xl border border-border/70 p-5 sm:p-7 shadow-sm hover:shadow-lg hover:border-accent/20 transition-all duration-500 group/card"
      >
        {/* Gold left accent on hover */}
        <div className="absolute left-0 top-4 bottom-4 w-1 rounded-full bg-accent/0 group-hover/card:bg-accent/40 transition-colors duration-500" />

        <h3 className="text-lg sm:text-xl font-bold text-text-primary mb-3 group-hover/card:text-primary transition-colors duration-300">
          {event.title}
        </h3>
        <p className="text-text-secondary text-sm sm:text-base leading-relaxed">
          {event.description}
        </p>
      </div>
    </div>
  );
}

export default function HistoryTimeline() {
return (
  <section id="history" className="py-20 md:py-28 bg-background relative overflow-hidden">
    {/* Vintage school photo - ultra faded */}
    <div
      className="absolute inset-0 opacity-[0.10] pointer-events-none"
      style={{
        backgroundImage: "url('/about/heroAbout.jpg')",
        backgroundSize: "100% ",
        
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        filter: "grayscale(25%) ",
      }}
    />

    {/* Architectural sketch lines - grid overlay */}
    <div
      className="absolute inset-0 opacity-[0.03] pointer-events-none"
      style={{
        backgroundImage: `
          linear-gradient(rgba(153,27,27,0.3) 0.5px, transparent 0.5px),
          linear-gradient(90deg, rgba(153,27,27,0.3) 0.5px, transparent 0.5px),
          linear-gradient(rgba(153,27,27,0.15) 0.5px, transparent 0.5px),
          linear-gradient(90deg, rgba(153,27,27,0.15) 0.5px, transparent 0.5px)
        `,
        backgroundSize: "80px 80px, 80px 80px, 16px 16px, 16px 16px",
        backgroundPosition: "0 0, 0 0, 8px 8px, 8px 8px",
      }}
    />

    {/* Diagonal sketch lines - architectural feel */}
    <div
      className="absolute inset-0 opacity-[0.02] pointer-events-none"
      style={{
        backgroundImage: `
          linear-gradient(45deg, rgba(153,27,27,0.4) 0.5px, transparent 0.5px),
          linear-gradient(-45deg, rgba(153,27,27,0.2) 0.5px, transparent 0.5px)
        `,
        backgroundSize: "120px 120px, 120px 120px",
      }}
    />

    {/* Laurel wreath - left side */}
    <div className="absolute left-0 top-1/3 -translate-y-1/2 pointer-events-none opacity-[0.04] hidden lg:block">
      <svg width="180" height="300" viewBox="0 0 180 300" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Left branch */}
        <path
          d="M90 280 C70 240 30 200 20 160 C10 120 20 80 40 50 C30 80 25 120 35 150 C45 180 65 210 90 240"
          stroke="#991b1b"
          strokeWidth="1.5"
          fill="none"
          strokeLinecap="round"
        />
        {/* Right branch */}
        <path
          d="M90 280 C110 240 150 200 160 160 C170 120 160 80 140 50 C150 80 155 120 145 150 C135 180 115 210 90 240"
          stroke="#991b1b"
          strokeWidth="1.5"
          fill="none"
          strokeLinecap="round"
        />
        {/* Leaves - left */}
        <ellipse cx="55" cy="100" rx="8" ry="4" fill="#991b1b" transform="rotate(-30 55 100)" />
        <ellipse cx="35" cy="130" rx="8" ry="4" fill="#991b1b" transform="rotate(-50 35 130)" />
        <ellipse cx="28" cy="165" rx="7" ry="3.5" fill="#991b1b" transform="rotate(-60 28 165)" />
        <ellipse cx="40" cy="195" rx="7" ry="3.5" fill="#991b1b" transform="rotate(-40 40 195)" />
        <ellipse cx="65" cy="220" rx="7" ry="3.5" fill="#991b1b" transform="rotate(-20 65 220)" />
        {/* Leaves - right */}
        <ellipse cx="125" cy="100" rx="8" ry="4" fill="#991b1b" transform="rotate(30 125 100)" />
        <ellipse cx="145" cy="130" rx="8" ry="4" fill="#991b1b" transform="rotate(50 145 130)" />
        <ellipse cx="152" cy="165" rx="7" ry="3.5" fill="#991b1b" transform="rotate(60 152 165)" />
        <ellipse cx="140" cy="195" rx="7" ry="3.5" fill="#991b1b" transform="rotate(40 140 195)" />
        <ellipse cx="115" cy="220" rx="7" ry="3.5" fill="#991b1b" transform="rotate(20 115 220)" />
        {/* Center star */}
        <circle cx="90" cy="260" r="6" fill="#eab308" opacity="0.6" />
      </svg>
    </div>

    {/* Laurel wreath - right side (mirrored, smaller) */}
    <div className="absolute right-0 top-2/3 -translate-y-1/2 pointer-events-none opacity-[0.03] hidden lg:block">
      <svg width="140" height="240" viewBox="0 0 180 300" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
          d="M90 280 C70 240 30 200 20 160 C10 120 20 80 40 50 C30 80 25 120 35 150 C45 180 65 210 90 240"
          stroke="#eab308"
          strokeWidth="1.5"
          fill="none"
          strokeLinecap="round"
        />
        <path
          d="M90 280 C110 240 150 200 160 160 C170 120 160 80 140 50 C150 80 155 120 145 150 C135 180 115 210 90 240"
          stroke="#eab308"
          strokeWidth="1.5"
          fill="none"
          strokeLinecap="round"
        />
        <ellipse cx="55" cy="100" rx="7" ry="3.5" fill="#eab308" transform="rotate(-30 55 100)" />
        <ellipse cx="35" cy="130" rx="7" ry="3.5" fill="#eab308" transform="rotate(-50 35 130)" />
        <ellipse cx="28" cy="165" rx="6" ry="3" fill="#eab308" transform="rotate(-60 28 165)" />
        <ellipse cx="40" cy="195" rx="6" ry="3" fill="#eab308" transform="rotate(-40 40 195)" />
        <ellipse cx="125" cy="100" rx="7" ry="3.5" fill="#eab308" transform="rotate(30 125 100)" />
        <ellipse cx="145" cy="130" rx="7" ry="3.5" fill="#eab308" transform="rotate(50 145 130)" />
        <ellipse cx="152" cy="165" rx="6" ry="3" fill="#eab308" transform="rotate(60 152 165)" />
        <ellipse cx="140" cy="195" rx="6" ry="3" fill="#eab308" transform="rotate(40 140 195)" />
      </svg>
    </div>

    {/* Large faded "AS" monogram */}
  <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none opacity-[0.15]">
  <Image
    src="/home/NavbarLogo.png"
    alt=""
    width={400}
    height={400}
    className="w-[350px] h-[350px] object-contain rounded-full"
  />
</div>

    {/* Warm gradient overlay */}
    <div
      className="absolute inset-0 pointer-events-none"
      style={{
        background: "radial-gradient(ellipse at center, transparent 40%, rgba(250,250,249,0.7) 100%)",
      }}
    />

    <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
      <SectionTitle
        title="Istoricul liceului"
        subtitle="O călătorie prin momentele cheie care au definit identitatea și excelența liceului nostru"
        alignment="center"
        accent="gold"
        className="mb-16"
      />

      <div>
        {historyTimeline.map((event: typeof historyTimeline[number], index: number) => (
          <TimelineItem key={event.year} event={event} index={index} />
        ))}
      </div>
    </div>
  </section>
);
}