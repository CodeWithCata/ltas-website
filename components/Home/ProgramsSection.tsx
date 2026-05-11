"use client";

import React, { useRef, useEffect } from "react";
import Image from "next/image";
import {
  Binary,
  Microscope,
  BookOpen,
  Users,
  Globe,
  ArrowRight,
} from "lucide-react";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cn } from "@/lib/utils";
import SectionTitle from "@/components/ui/SectionTitle";
import { educationalPrograms, defaultCardBgMap, type Program } from "@/lib/data/home/programs";

gsap.registerPlugin(ScrollTrigger);

const iconMap = {
  Binary,
  Microscope,
  BookOpen,
  Users,
  Globe,
} as const;

const colorMap: Record<Program["color"], {
  iconBg: string;
  iconColor: string;
  border: string;
  badge: string;
  glow: string;
}> = {
  primary: {
    iconBg: "bg-primary/10",
    iconColor: "text-primary",
    border: "border-border hover:border-primary/40",
    badge: "bg-primary text-white",
    glow: "group-hover:shadow-primary/10",
  },
  blue: {
    iconBg: "bg-blue-100",
    iconColor: "text-blue-700",
    border: "border-border hover:border-blue-300",
    badge: "bg-blue-600 text-white",
    glow: "group-hover:shadow-blue-500/10",
  },
  purple: {
    iconBg: "bg-purple-100",
    iconColor: "text-purple-700",
    border: "border-border hover:border-purple-300",
    badge: "bg-purple-600 text-white",
    glow: "group-hover:shadow-purple-500/10",
  },
  emerald: {
    iconBg: "bg-emerald-100",
    iconColor: "text-emerald-700",
    border: "border-border hover:border-emerald-300",
    badge: "bg-emerald-600 text-white",
    glow: "group-hover:shadow-emerald-500/10",
  },
  amber: {
    iconBg: "bg-accent/15",
    iconColor: "text-accent",
    border: "border-border hover:border-accent/40",
    badge: "bg-accent text-white",
    glow: "group-hover:shadow-accent/10",
  },
};

export default function ProgramsSection() {
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const iconRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    cardRefs.current.forEach((card, index) => {
      if (!card) return;

      gsap.fromTo(
        card,
        {
          opacity: 0,
          y: 80,
          scale: 0.92,
          rotateY: index % 2 === 0 ? -3 : 3,
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          rotateY: 0,
          duration: 0.9,
          delay: index * 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: card,
            start: "top 85%",
            toggleActions: "play none none none",
          },
        }
      );
    });

    iconRefs.current.forEach((icon, index) => {
      if (!icon) return;

      gsap.to(icon, {
        y: -6,
        duration: 2,
        repeat: -1,
        yoyo: true,
        ease: "power1.inOut",
        delay: index * 0.3,
      });
    });

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  const setCardRef = (index: number) => (el: HTMLDivElement | null) => {
    cardRefs.current[index] = el;
  };

  const setIconRef = (index: number) => (el: HTMLDivElement | null) => {
    iconRefs.current[index] = el;
  };

  return (
    <section className="relative py-20 md:py-28 bg-background overflow-hidden">
      {/* Gold dot pattern */}
      <div
        className="absolute inset-0 opacity-[0.025] pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(circle, #eab308 1px, transparent 1px)",
          backgroundSize: "22px 22px",
        }}
      />

      {/* Large faded gold glow */}
      <div
        className="absolute -bottom-40 left-1/2 -translate-x-1/2 w-[600px] h-[400px] rounded-full opacity-[0.03] pointer-events-none"
        style={{
          background: "radial-gradient(ellipse at center, #eab308 0%, transparent 70%)",
        }}
      />

      {/* Curved entrance */}
      <div className="absolute top-0 left-0 right-0 z-10 pointer-events-none">
        <svg
          viewBox="0 0 1440 60"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-auto"
          preserveAspectRatio="none"
        >
          <path
            d="M0 0H1440V15C1200 55 960 55 720 40C480 25 240 15 0 30V0Z"
            fill="#ffffff"
          />
        </svg>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div ref={setCardRef(-1)}>
          <SectionTitle
            title="Programe educaționale"
            subtitle="Oferim specializări diverse, de la științe exacte la discipline umaniste, pentru a răspunde aspirațiilor fiecărui elev"
            alignment="center"
            accent="gold"
            className="mb-12 md:mb-16"
          />
        </div>

        {/* Programs Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {educationalPrograms.map((program, index) => {
            const Icon = iconMap[program.icon as keyof typeof iconMap];
            const colors = colorMap[program.color];
            const hasImageBg = program.cardBg && program.cardBg.startsWith("/");

            return (
              <div
                key={program.id}
                ref={setCardRef(index)}
                style={{ perspective: "1200px" }}
              >
                <Link
                  href={`/academic#${program.id}`}
                  className={cn(
                    "group relative block rounded-2xl border p-6 sm:p-8 h-full transition-all duration-500 hover:-translate-y-2 hover:shadow-xl overflow-hidden",
                    colors.border,
                    colors.glow,
                    hasImageBg ? "bg-surface" : defaultCardBgMap[program.color]
                  )}
                >
                  {/* Background Image with overlays */}
                  {hasImageBg && (
                    <>
                      <Image
                        src={program.cardBg!}
                        alt=""
                        fill
                        className="object-cover object-bottom-right"
                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      />
                      {/* Darker at bottom for text readability, lighter at top */}
                      <div className="absolute inset-0 bg-gradient-to-b from-white/30 via-white/10 to-black/50" />
                      {/* Subtle color tint */}
                      <div
                        className={cn(
                          "absolute inset-0 opacity-[0.15]",
                          program.color === "primary" && "bg-primary",
                          program.color === "emerald" && "bg-emerald-900",
                          program.color === "purple" && "bg-purple-900",
                          program.color === "amber" && "bg-amber-900",
                          program.color === "blue" && "bg-blue-900"
                        )}
                      />
                    </>
                  )}

                  {/* Content wrapper */}
                  <div className="relative z-10 flex flex-col h-full">
                  

                    {/* Icon & Badge */}
                    <div className="flex items-start justify-between mb-5 sm:mb-7">
                  <div
  ref={setIconRef(index)}
  className={cn(
    "relative w-12 h-12 sm:w-14 sm:h-14 rounded-2xl flex items-center justify-center transition-all duration-500 group-hover:scale-110 group-hover:shadow-lg",
    hasImageBg
      ? "bg-white/15 backdrop-blur-sm"
      : colors.iconBg
  )}
>
  {/* Subtle glow behind icon */}
  <div className={cn(
    "absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-md",
    hasImageBg ? "bg-white/10" : colors.iconBg
  )} />
  <Icon className={cn(
    "relative w-8 h-8 sm:w-7 sm:h-7 transition-all duration-500",
    hasImageBg ? "text-white drop-shadow-sm" : colors.iconColor
  )} />
</div>
                      <span
                        className={cn(
                          "text-[10px] sm:text-[11px] font-semibold px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full shadow-sm whitespace-nowrap",
                          colors.badge
                        )}
                      >
                        {program.subtitle}
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className={cn(
                      "text-lg sm:text-xl font-bold mb-3 sm:mb-4 group-hover:text-primary transition-colors duration-300 leading-tight",
                      hasImageBg ? "text-white" : "text-text-primary"
                    )}>
                      {program.title}
                    </h3>

                    {/* Description */}
                    <p className={cn(
                      "text-sm leading-relaxed mb-6 sm:mb-8 line-clamp-3",
                      hasImageBg ? "text-white/75" : "text-text-secondary"
                    )}>
                      {program.description}
                    </p>

                    {/* Subjects */}
                    <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-6 sm:mb-8">
                      {program.subjects.map((subject) => (
                        <span
                          key={subject}
                          className={cn(
                            "text-[10px] sm:text-[11px] font-medium px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-lg transition-all duration-300",
                            hasImageBg
                              ? "text-white/80 bg-white/15 group-hover:bg-white/25 group-hover:text-white"
                              : "text-text-secondary bg-neutral-100 group-hover:bg-primary/[0.06] group-hover:text-primary"
                          )}
                        >
                          {subject}
                        </span>
                      ))}
                    </div>

                    {/* Spacer to push CTA to bottom */}
                    <div className="flex-1" />

                    {/* Separator + CTA */}
                    <div className={cn(
                      "w-full h-px mb-4 sm:mb-5 transition-colors duration-500",
                      hasImageBg ? "bg-white/20 group-hover:bg-white/40" : "bg-border/40 group-hover:bg-accent/25"
                    )} />

                    <div className="flex items-center justify-between">
                      <span className={cn(
                        "text-xs sm:text-sm font-medium opacity-0 group-hover:opacity-100 transition-all duration-300 -translate-x-2 group-hover:translate-x-0 hidden sm:block",
                        hasImageBg ? "text-white" : "text-primary"
                      )}>
                        Detalii program
                      </span>
                      <span className={cn(
                        "text-xs sm:text-sm font-medium sm:hidden",
                        hasImageBg ? "text-white" : "text-primary"
                      )}>
                        Detalii
                      </span>
                      <div className="flex items-center gap-1.5 sm:gap-2 ml-auto group-hover:gap-3 transition-all duration-300">
                        <span className={cn(
                          "sm:hidden text-xs font-medium",
                          hasImageBg ? "text-white" : "text-primary"
                        )}>
                          program
                        </span>
                        <span
                          className={cn(
                            "w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center transition-all duration-300",
                            hasImageBg
                              ? "bg-white/20 text-white group-hover:bg-white group-hover:text-primary"
                              : "bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white group-hover:shadow-md group-hover:shadow-primary/20"
                          )}
                        >
                          <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 group-hover:translate-x-0.5 transition-transform" />
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}