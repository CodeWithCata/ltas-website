"use client";

import React from "react";
import { ArrowRight } from "lucide-react";
import Button from "@/components/ui/Button";
import SectionTitle from "@/components/ui/SectionTitle";
import StatsCounter from "@/components/ui/StatsCounter";
import FadeUp from "@/components/animations/FadeUp";
import { schoolStats } from "@/lib/data/home/stats";

export default function AboutPreview() {
  return (
  <section className="relative py-20 md:py-28 lg:py-36 bg-background overflow-hidden">

<div className="absolute top-0 left-0 right-0 z-10 pointer-events-none">
  <svg
    viewBox="0 0 1440 120"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="w-full h-auto"
    preserveAspectRatio="none"
  >
    <path
      d="M0 0H1440V30C1200 120 1080 90 720 90C360 90 240 120 0 60V0Z"
      fill="#ffffff"
    />
    <path
      d="M0 0H1440V30C1200 120 1080 90 720 90C360 90 240 120 0 60V0Z"
      fill="url(#aboutCurveGradient)"
      opacity="0.5"
    />
    <defs>
      <linearGradient id="aboutCurveGradient" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#991b1b" stopOpacity="0.08" />
        <stop offset="50%" stopColor="#eab308" stopOpacity="0.05" />
        <stop offset="100%" stopColor="#991b1b" stopOpacity="0.08" />
      </linearGradient>
    </defs>
  </svg>
</div>

{/* Shadow below the curve for depth */}
<div
  className="absolute top-[80px] md:top-[100px] left-0 right-0 h-12 z-[9] pointer-events-none"
  style={{
    background: "linear-gradient(to bottom, rgba(0,0,0,0.25) 0%, transparent 100%)",
  }}
/>


  {/* Curved entrance at top */}
  <div className="absolute top-0 left-0 right-0 h-24 bg-gradient-to-b from-white to-transparent z-10" />
  
  <div
    className="absolute -top-1 left-0 right-0 h-16 z-10"
    style={{
      background: "linear-gradient(to bottom, #ffffff 0%, transparent 100%)",
      clipPath: "ellipse(75% 100% at 50% 0%)",
    }}
  />

     

      {/* Diagonal gold accent line */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-px h-64 bg-accent/15 rotate-12 hidden lg:block" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Text Content */}
          <FadeUp>
            <div className="relative">
              {/* Vertical gold rule */}
              <div className="absolute -left-6 top-0 bottom-0 w-px bg-accent/20 hidden sm:block" />

              <SectionTitle
                title="Peste 50 de ani de excelență în educație"
                subtitle="Liceul Teoretic Anghel Saligny din Cernavodă formează generații de tineri pasionați, oferind un mediu academic riguros și orientat spre performanță."
                alignment="left"
                accent="gold"
              />
              <div className="mt-8 space-y-4 text-text-secondary leading-relaxed">
                <p>
                  Fondat în 1972, liceul nostru și-a construit o reputație solidă
                  bazată pe rezultate academice remarcabile, profesori dedicați și
                  o comunitate care pune preț pe valori autentice.
                </p>
                <p>
                  Pregătim elevii pentru viitor printr-o abordare modernă, care
                  îmbină cunoștințele teoretice solide cu abilități practice
                  esențiale. De la științe exacte la științe umaniste, fiecare
                  elev își descoperă pasiunea și potențialul maxim.
                </p>
              </div>
              <div className="mt-8">
                <Button
                  href="/about"
                  variant="primary"
                  size="md"
                  icon={<ArrowRight className="w-4 h-4" />}
                  iconPosition="right"
                >
                  Descoperă povestea noastră
                </Button>
              </div>
            </div>
          </FadeUp>

          {/* Statistics */}
          <div className="grid grid-cols-2 gap-5 md:gap-7">
            {schoolStats.map((stat: typeof schoolStats[number], index: number) => (
              <FadeUp
                key={stat.id}
                delay={index * 0.15 + 0.2}
                className={index % 2 === 0 ? "mt-0" : "mt-10"}
              >
                <div className="group relative bg-surface/80 backdrop-blur-sm rounded-[20px] rounded-br-[28px] border border-border/80 p-6 md:p-8 transition-all duration-500 hover:-translate-y-1.5 hover:shadow-lg hover:shadow-primary/[0.04] hover:border-accent/20">
                  {/* Gold corner accent */}
                  <div className="absolute top-0 right-0 w-0 h-0 border-t-[20px] border-t-accent/25 border-l-[20px] border-l-transparent rounded-tr-[20px]" />

                  {/* Subtle inner shadow */}
                  <div className="absolute inset-2 rounded-2xl shadow-[inset_0_1px_2px_rgba(0,0,0,0.03)] pointer-events-none" />

                  <StatsCounter
                    value={stat.value}
                    suffix={stat.suffix}
                    label={stat.label}
                    description={stat.description}
                  />
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </div>

 <div
    className="absolute left-0 top-0 bottom-0 w-8 opacity-[0.04] pointer-events-none"
    style={{
      backgroundImage: `
        repeating-linear-gradient(
          90deg,
          transparent,
          transparent 2px,
          #991b1b 2px,
          #991b1b 2.5px,
          transparent 2.5px,
          transparent 5px
        )
      `,
    }}
  />

  {/* Book page edge texture - right side (mirrored) */}
  <div
    className="absolute right-0 top-0 bottom-0 w-8 opacity-[0.04] pointer-events-none"
    style={{
      backgroundImage: `
        repeating-linear-gradient(
          270deg,
          transparent,
          transparent 2px,
          #991b1b 2px,
          #991b1b 2.5px,
          transparent 2.5px,
          transparent 5px
        )
      `,
    }}
  />

  {/* Gold dot grid */}
  <div
    className="absolute inset-0 opacity-[0.025] pointer-events-none"
    style={{
      backgroundImage: "radial-gradient(circle, #eab308 1px, transparent 1px)",
      backgroundSize: "24px 24px",
    }}
  />

  {/* Large faded crimson circle - top right */}
  <div
    className="absolute -top-40 -right-40 w-[500px] h-[500px] rounded-full opacity-[0.02] pointer-events-none"
    style={{
      background: "radial-gradient(circle, #991b1b 0%, transparent 70%)",
    }}
  />

  {/* Large faded gold circle - bottom left */}
  <div
    className="absolute -bottom-20 -left-20 w-[350px] h-[350px] rounded-full opacity-[0.03] pointer-events-none"
    style={{
      background: "radial-gradient(circle, #eab308 0%, transparent 70%)",
    }}
  />

  <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"></div>
<div className="absolute top-16 left-[15%] w-3 h-3 bg-accent/10 rounded-sm rotate-45" />
  <div className="absolute top-24 left-[18%] w-2 h-2 bg-accent/08 rounded-full" />
  <div className="absolute top-12 right-[20%] w-4 h-4 bg-primary/06 rounded-sm rotate-12" />
  <div className="absolute top-20 right-[22%] w-2 h-2 bg-accent/10 rounded-full" />
  <div className="absolute top-32 left-[45%] w-2.5 h-2.5 bg-accent/06 rounded-sm -rotate-12" />

  {/* Book page edge texture - left side */}
  <div
    className="absolute left-0 top-0 bottom-0 w-8 opacity-[0.04] pointer-events-none"
    style={{
      backgroundImage: `repeating-linear-gradient(90deg, transparent, transparent 2px, #991b1b 2px, #991b1b 2.5px, transparent 2.5px, transparent 5px)`,
    }}
  />

  {/* Book page edge texture - right side */}
  <div
    className="absolute right-0 top-0 bottom-0 w-8 opacity-[0.04] pointer-events-none"
    style={{
      backgroundImage: `repeating-linear-gradient(270deg, transparent, transparent 2px, #991b1b 2px, #991b1b 2.5px, transparent 2.5px, transparent 5px)`,
    }}
  />

  {/* Gold dot grid */}
  <div
    className="absolute inset-0 opacity-[0.025] pointer-events-none"
    style={{
      backgroundImage: "radial-gradient(circle, #eab308 1px, transparent 1px)",
      backgroundSize: "24px 24px",
    }}
  />

  {/* Large faded crimson circle - top right */}
  <div
    className="absolute -top-40 -right-40 w-[500px] h-[500px] rounded-full opacity-[0.02] pointer-events-none"
    style={{
      background: "radial-gradient(circle, #991b1b 0%, transparent 70%)",
    }}
  />

  {/* Large faded gold circle - bottom left */}
  <div
    className="absolute -bottom-20 -left-20 w-[350px] h-[350px] rounded-full opacity-[0.03] pointer-events-none"
    style={{
      background: "radial-gradient(circle, #eab308 0%, transparent 70%)",
    }}
  />

  {/* Diagonal gold accent line */}
  <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-px h-64 bg-accent/15 rotate-12 hidden lg:block" />

    </section>
  );
}