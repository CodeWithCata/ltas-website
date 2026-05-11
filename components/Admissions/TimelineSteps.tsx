"use client";

import React, { useRef, useEffect } from "react";
import { FileText, PenTool, BarChart3, Monitor, CheckCircle, LucideIcon } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cn } from "@/lib/utils";
import SectionTitle from "@/components/ui/SectionTitle";
import { admissionTimeline } from "@/lib/data/admissions/timeline";

gsap.registerPlugin(ScrollTrigger);

const stepIcons: Record<string, LucideIcon> = {
  FileText, PenTool, BarChart3, Monitor, CheckCircle,
};

export default function TimelineSteps() {
  const containerRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Progress line filling animation
      gsap.fromTo(
        lineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 70%",
            end: "bottom 80%",
            scrub: 1,
          },
        }
      );

      // 2. Individual step entrance animation
      stepRefs.current.forEach((el) => {
        if (!el) return;
        gsap.fromTo(
          el,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 90%",
              toggleActions: "play none none none",
            },
          }
        );
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="py-24 md:py-32 bg-[#fafaf9] overflow-hidden" ref={containerRef}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          title="Procesul de admitere"
          subtitle="Urmează acești pași pentru a te alătura comunității noastre"
          alignment="center"
          accent="gold"
          className="mb-24"
        />

        <div className="relative">
          {/* Main vertical line (Static) */}
          <div className="absolute left-6 md:left-1/2 md:-translate-x-1/2 top-0 bottom-0 w-[2px] bg-[#e5e7eb]" />
          
          {/* Progress line (Animated) */}
          <div 
            ref={lineRef}
            className="absolute left-6 md:left-1/2 md:-translate-x-1/2 top-0 bottom-0 w-[2px] bg-[#991b1b] origin-top z-10" 
          />

          <div className="space-y-16 md:space-y-24">
            {admissionTimeline.map((step, index) => {
              const Icon = stepIcons[step.icon];
              const isEven = index % 2 === 0;

              return (
                <div
                  key={step.id}
                  ref={(el) => { stepRefs.current[index] = el; }}
                  className={cn(
                    "relative flex items-center w-full group",
                    "flex-row md:justify-between",
                    !isEven && "md:flex-row-reverse"
                  )}
                >
                  {/* Content Card */}
                  <div className="ml-16 md:ml-0 md:w-[44%]">
                    <div className="bg-[#ffffff] p-8 rounded-[2rem] border border-[#e5e7eb] transition-all duration-500 shadow-sm hover:shadow-xl hover:shadow-[#111827]/5 group-hover:border-[#991b1b]/20">
                      <div className="flex items-center justify-between mb-5">
                        <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-[#eab308]">
                          Pasul {step.step}
                        </span>
                        <span className="text-[11px] font-semibold text-[#6b7280] bg-[#fafaf9] px-3 py-1 rounded-full border border-[#e5e7eb]">
                          {step.date}
                        </span>
                      </div>
                      
                      <h3 className="text-xl font-bold text-[#111827] mb-3 group-hover:text-[#991b1b] transition-colors duration-300">
                        {step.title}
                      </h3>
                      
                      <p className="text-[#6b7280] text-sm md:text-base leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>

                  {/* Icon Anchor */}
                  <div className={cn(
                    "absolute left-0 md:left-1/2 md:-translate-x-1/2 z-20",
                    "w-12 h-12 rounded-full bg-[#ffffff] border-2 border-[#e5e7eb] flex items-center justify-center transition-all duration-500",
                    "group-hover:border-[#991b1b] group-hover:shadow-[0_0_20px_rgba(153,27,27,0.2)]"
                  )}>
                    <div className="w-8 h-8 rounded-full bg-[#991b1b] flex items-center justify-center text-white shadow-inner">
                      {Icon && <Icon className="w-4 h-4" />}
                    </div>
                  </div>

                  {/* Spacer for desktop layout */}
                  <div className="hidden md:block md:w-[44%]" />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}