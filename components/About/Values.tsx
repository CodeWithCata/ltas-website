"use client";

import React, { useRef, useEffect } from "react";
import {
  Trophy, Shield, Heart, Lightbulb, Users, Target,
} from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SectionTitle from "@/components/ui/SectionTitle";
import { schoolValues } from "@/lib/data/about/values";

gsap.registerPlugin(ScrollTrigger);

const iconMap: Record<string, React.ComponentType<{ className?: string; size?: number; strokeWidth?: number }>> = {
  Trophy, Shield, Heart, Lightbulb, Users, Target,
};

const curveOffsets = [
  { x: "0px",    rotate: "-1deg"  },
  { x: "120px",  rotate: "1.5deg" },
  { x: "-80px",  rotate: "-1deg"  },
  { x: "100px",  rotate: "1.2deg" },
  { x: "-50px",  rotate: "-0.8deg"},
  { x: "0px",    rotate: "0deg"   },
];

export default function Values() {
  const containerRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const wmRefs = useRef<(HTMLDivElement | null)[]>([]);
  const pathRef = useRef<SVGPathElement>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!spotlightRef.current || !containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      gsap.to(spotlightRef.current, {
        x, y,
        duration: 0.8,
        ease: "power2.out"
      });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (pathRef.current) {
        gsap.fromTo(pathRef.current, 
          { strokeDasharray: "2000", strokeDashoffset: "2000" },
          {
            strokeDashoffset: "0",
            ease: "none",
            scrollTrigger: {
              trigger: containerRef.current,
              start: "top 60%",
              end: "bottom 80%",
              scrub: 1.5,
            }
          }
        );
      }

      cardRefs.current.forEach((card, i) => {
        if (!card) return;
        gsap.fromTo(card,
          { opacity: 0, y: 100, scale: 0.9 },
          {
            opacity: 1, y: 0, scale: 1,
            duration: 1.2,
            ease: "power4.out",
            scrollTrigger: {
              trigger: card,
              start: "top 92%",
              toggleActions: "play none none none",
            },
          }
        );

        if (wmRefs.current[i]) {
          gsap.to(wmRefs.current[i], {
            y: -80,
            rotate: i % 2 === 0 ? 8 : -8,
            ease: "none",
            scrollTrigger: {
              trigger: card,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            }
          });
        }
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      id="values" 
      ref={containerRef}
      className="relative py-28 md:py-40 bg-[#fafaf9] overflow-hidden"
    >
      {/* Background Decor */}
      <div className="absolute inset-0 pointer-events-none">
        <div 
          ref={spotlightRef}
          className="absolute -left-[250px] -top-[250px] w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] mix-blend-multiply"
        />
        
        <div 
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: `linear-gradient(#991b1b 1.5px, transparent 1.5px), linear-gradient(90deg, #991b1b 1.5px, transparent 1.5px)`,
            backgroundSize: '80px 80px',
            maskImage: 'radial-gradient(circle at center, black, transparent 90%)'
          }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          title="Valorile noastre"
          subtitle="Fundamentul excelenței academice și al caracterului integru"
          alignment="center"
          accent="gold"
          className="mb-32"
        />

        <div className="relative">
          {/* Connecting Thread SVG */}
          <svg className="hidden lg:block absolute left-1/2 top-0 -translate-x-1/2 w-full h-full pointer-events-none fill-none" viewBox="0 0 400 1400">
            <defs>
              <linearGradient id="threadGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#991b1b" stopOpacity="0" />
                <stop offset="20%" stopColor="#991b1b" stopOpacity="0.15" />
                <stop offset="80%" stopColor="#eab308" stopOpacity="0.15" />
                <stop offset="100%" stopColor="#eab308" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path 
              ref={pathRef}
              d="M200,0 C280,200 120,400 200,600 C280,800 120,1000 200,1200" 
              stroke="url(#threadGradient)"
              strokeWidth="2.5" 
              strokeLinecap="round"
              strokeDasharray="10,10"
            />
          </svg>

          <div className="flex flex-col gap-16 md:gap-24">
            {schoolValues.map((value, index) => {
              const Icon = iconMap[value.icon];
              const offset = curveOffsets[index] ?? { x: "0px", rotate: "0deg" };
              const isEven = index % 2 === 0;

              return (
                <div
                  key={value.id}
                  ref={(el) => { cardRefs.current[index] = el; }}
                  className={`w-full flex ${isEven ? 'lg:justify-start' : 'lg:justify-end'}`}
                >
                  <div 
                    className="relative w-full max-w-xl group"
                    style={{ transform: `lg:translateX(${offset.x}) lg:rotate(${offset.rotate})` }}
                  >
                    {/* Watermark Icon */}
                    <div
                      ref={(el) => { wmRefs.current[index] = el; }}
                      className="absolute -top-16 -right-10 pointer-events-none select-none opacity-[0.03] group-hover:opacity-[0.07] transition-all duration-700"
                    >
                      {Icon && <Icon size={260} strokeWidth={0.5} className="text-primary" />}
                    </div>

                    {/* Card Body */}
                    <div className="relative overflow-hidden bg-white/90 backdrop-blur-xl border border-white rounded-[2.5rem] p-10 shadow-[0_10px_40px_rgba(0,0,0,0.03)] hover:shadow-[0_30px_70px_rgba(153,27,27,0.08)] transition-all duration-500 ease-out hover:-translate-y-2">
                      
                      {/* Shimmer Effect */}
                      <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out bg-gradient-to-r from-transparent via-white/40 to-transparent pointer-events-none" />

                      <div className="flex flex-col md:flex-row items-start gap-8 relative z-10">
                        {/* Icon Container */}
                        <div className="relative flex-shrink-0">
                          <div className="absolute inset-0 bg-primary/20 blur-xl rounded-full scale-0 group-hover:scale-150 transition-transform duration-700" />
                          <div className="relative w-16 h-16 rounded-2xl bg-white shadow-lg flex items-center justify-center group-hover:rotate-[10deg] transition-all duration-500 border border-slate-100">
                            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white">
                              {Icon && <Icon size={24} strokeWidth={2} />}
                            </div>
                            <div className="absolute -inset-1.5 border border-dashed border-primary/20 rounded-2xl rotate-45 opacity-0 group-hover:opacity-100 group-hover:rotate-90 transition-all duration-1000" />
                          </div>
                        </div>

                        <div className="flex-1">
                          <h3 className="text-2xl font-bold text-slate-900 mb-4 group-hover:text-primary transition-colors duration-500 tracking-tight">
                            {value.title}
                          </h3>
                          
                          <p className="text-slate-600 leading-relaxed text-base md:text-lg transition-opacity duration-500">
                            {value.description}
                          </p>
                        </div>
                      </div>

                      {/* Hover Border & Bottom Bar */}
                      <div className="absolute inset-0 border-2 border-transparent group-hover:border-primary/5 rounded-[2.5rem] transition-colors duration-500 pointer-events-none" />
                      <div className="absolute bottom-0 left-0 h-1.5 bg-gradient-to-r from-primary/40 to-accent w-0 group-hover:w-full transition-all duration-700 ease-in-out" />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}