"use client";

import React, { useRef, useEffect } from "react";
import { Target, Eye, ArrowRight } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SectionTitle from "@/components/ui/SectionTitle";
import { missionVision } from "@/lib/data/about/mission";

gsap.registerPlugin(ScrollTrigger);

export default function MissionVision() {
  const missionRef = useRef<HTMLDivElement>(null);
  const visionRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const mission = missionRef.current;
    const vision = visionRef.current;

    if (mission) {
      gsap.fromTo(
        mission,
        { opacity: 0, x: -40, rotateY: 3 },
        {
          opacity: 1,
          x: 0,
          rotateY: 0,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: {
            trigger: mission,
            start: "top 82%",
            toggleActions: "play none none none",
          },
        }
      );
    }

    if (vision) {
      gsap.fromTo(
        vision,
        { opacity: 0, x: 40, rotateY: -3 },
        {
          opacity: 1,
          x: 0,
          rotateY: 0,
          duration: 0.9,
          delay: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: vision,
            start: "top 82%",
            toggleActions: "play none none none",
          },
        }
      );
    }

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return (
    <section ref={sectionRef} id="mission" className="relative py-20 md:py-28 bg-white overflow-hidden">
      {/* Subtle grid texture */}
      <div
        className="absolute inset-0 opacity-[0.015] pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(rgba(153,27,27,0.15) 1px, transparent 1px),
            linear-gradient(90deg, rgba(153,27,27,0.15) 1px, transparent 1px)
          `,
          backgroundSize: "40px 40px",
        }}
      />

      {/* Gold glow blob - top right */}
      <div
        className="absolute -top-20 -right-20 w-[350px] h-[350px] rounded-full opacity-[0.03] pointer-events-none"
        style={{
          background: "radial-gradient(circle, #eab308 0%, transparent 70%)",
        }}
      />

      {/* Crimson glow blob - bottom left */}
      <div
        className="absolute -bottom-20 -left-20 w-[300px] h-[300px] rounded-full opacity-[0.02] pointer-events-none"
        style={{
          background: "radial-gradient(circle, #991b1b 0%, transparent 70%)",
        }}
      />

      {/* Curved entrance */}
      <div className="absolute top-0 left-0 right-0 z-10 pointer-events-none">
        <svg
          viewBox="0 0 1440 50"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-auto"
          preserveAspectRatio="none"
        >
          <path
            d="M0 0H1440V12C1200 45 960 45 720 32C480 20 240 12 0 25V0Z"
            fill="#fafaf9"
          />
        </svg>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          title="Misiune și Viziune"
          subtitle="Principiile care ne ghidează în formarea viitoarelor generații"
          alignment="center"
          accent="gold"
          className="mb-16"
        />

        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          {/* Mission Card */}
          <div ref={missionRef} style={{ perspective: "1200px" }}>
<div 
  className="group relative bg-background border border-border/70 p-8 sm:p-10 h-full transition-all duration-500 hover:-translate-y-2 hover:shadow-xl hover:shadow-primary/[0.04] hover:border-primary/20"
  style={{
    clipPath: "polygon(0 0, 42% 0, 50% 16px, 58% 0, 100% 0, 100% 100%, 0 100%)",
    borderRadius: "16px",
  }}
>



  
              {/* Top accent bar */}
              <div className="w-16 h-1.5 bg-primary/60 rounded-full mb-8 group-hover:w-24 transition-all duration-500" />

              {/* Icon */}
              <div className="relative w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-7 group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-primary/10 transition-all duration-500">
                <Target className="w-8 h-8 text-primary" />
                {/* Pulsing ring */}
                <div className="absolute -inset-1 rounded-2xl border-2 border-primary/10 animate-pulse" />
              </div>

              <h3 className="text-2xl md:text-3xl font-bold text-text-primary mb-5 group-hover:text-primary transition-colors duration-300">
                {missionVision.mission.title}
              </h3>
              <p className="text-text-secondary leading-relaxed mb-7">
                {missionVision.mission.content}
              </p>

             <ul className="space-y-4">
  {missionVision.mission.points.map((point: string) => (
    <li
      key={point}
      className="group/item flex items-start gap-4 text-sm text-text-secondary transition-all duration-300 hover:translate-x-2"
    >
      <span className="relative mt-1.5 flex-shrink-0">
        <span className="block w-2.5 h-2.5 rounded-full bg-primary/30 group-hover/item:bg-primary group-hover/item:scale-150 transition-all duration-300" />
        <span className="absolute inset-0 rounded-full bg-primary/10 group-hover/item:scale-[2] group-hover/item:opacity-0 transition-all duration-500" />
      </span>
      <span className="leading-relaxed group-hover/item:text-primary group-hover/item:font-medium transition-all duration-300">
        {point}
      </span>
    </li>
  ))}
</ul>
            </div>
          </div>

          {/* Vision Card */}
          <div ref={visionRef} style={{ perspective: "1200px" }}>
            <div 
  className="group relative bg-background border border-border/70 p-8 sm:p-10 h-full transition-all duration-500 hover:-translate-y-2 hover:shadow-xl hover:shadow-accent/[0.04] hover:border-accent/30"
  style={{
    clipPath: "polygon(0 0, 100% 0, 100% 100%, 58% 100%, 50% calc(100% - 16px), 42% 100%, 0 100%)",
    borderRadius: "16px",
  }}
>
              {/* Top accent bar */}
              <div className="w-16 h-1.5 bg-accent/60 rounded-full mb-8 group-hover:w-24 transition-all duration-500" />

              {/* Icon */}
              <div className="relative w-16 h-16 rounded-2xl bg-accent/15 flex items-center justify-center mb-7 group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-accent/10 transition-all duration-500">
                <Eye className="w-8 h-8 text-accent" />
                {/* Pulsing ring */}
                <div className="absolute -inset-1 rounded-2xl border-2 border-accent/20 animate-pulse" />
              </div>

              <h3 className="text-2xl md:text-3xl font-bold text-text-primary mb-5 group-hover:text-accent transition-colors duration-300">
                {missionVision.vision.title}
              </h3>
              <p className="text-text-secondary leading-relaxed mb-7">
                {missionVision.vision.content}
              </p>

           <ul className="space-y-4">
  {missionVision.vision.points.map((point: string) => (
    <li
      key={point}
      className="group/item flex items-start gap-4 text-sm text-text-secondary transition-all duration-300 hover:translate-x-2"
    >
      <span className="relative mt-1.5 flex-shrink-0">
        <span className="block w-2.5 h-2.5 rounded-full bg-accent/30 group-hover/item:bg-accent group-hover/item:scale-150 transition-all duration-300" />
        <span className="absolute inset-0 rounded-full bg-accent/10 group-hover/item:scale-[2] group-hover/item:opacity-0 transition-all duration-500" />
      </span>
      <span className="leading-relaxed group-hover/item:text-accent group-hover/item:font-medium transition-all duration-300">
        {point}
      </span>
    </li>
  ))}
</ul>
            </div>
          </div>
        </div>
      </div>


      
    </section>
  );
}