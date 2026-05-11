"use client";

import React, { useRef, useEffect } from "react";
import { Quote, Star } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SectionTitle from "@/components/ui/SectionTitle";
import { testimonials } from "@/lib/data/home/testimonials";
import { cn } from "@/lib/utils";
gsap.registerPlugin(ScrollTrigger);

export default function TestimonialsSection() {
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    cardRefs.current.forEach((card, index) => {
      if (!card) return;

      gsap.fromTo(
        card,
        {
          opacity: 0,
          y: 60,
          scale: 0.93,
          rotateY: index === 0 ? -2 : index === 1 ? 0 : 2,
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          rotateY: 0,
          duration: 0.85,
          delay: index * 0.18,
          ease: "power3.out",
          scrollTrigger: {
            trigger: card,
            start: "top 88%",
            toggleActions: "play none none none",
          },
        }
      );
    });

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  const setCardRef = (index: number) => (el: HTMLDivElement | null) => {
    cardRefs.current[index] = el;
  };

  return (
    <section ref={sectionRef} className="relative py-20 md:py-28 bg-white overflow-hidden">
      {/* Background texture */}
      <div
        className="absolute inset-0 opacity-[0.015] pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(rgba(153,27,27,0.2) 1px, transparent 1px),
            linear-gradient(90deg, rgba(153,27,27,0.2) 1px, transparent 1px)
          `,
          backgroundSize: "50px 50px",
        }}
      />

      {/* Large faded quote mark */}
      <div className="absolute -top-20 right-[10%] select-none pointer-events-none opacity-[0.03]">
        <Quote className="w-[350px] h-[350px] text-primary" />
      </div>

      {/* Gold accent circle - bottom left */}
      <div
        className="absolute -bottom-32 -left-20 w-[400px] h-[400px] rounded-full opacity-[0.025] pointer-events-none"
        style={{
          background: "radial-gradient(circle, #eab308 0%, transparent 70%)",
        }}
      />

      {/* Side decorations - left */}
      <div className="absolute left-8 top-1/3 -translate-y-1/2 hidden xl:flex flex-col gap-6 pointer-events-none">
        <div className="w-1 h-16 bg-accent/15 rounded-full" />
        <div className="w-1.5 h-1.5 rounded-full bg-accent/20" />
        <div className="w-1 h-10 bg-primary/10 rounded-full ml-2" />
        <div className="w-1.5 h-1.5 rounded-full bg-accent/15" />
        <div className="w-1 h-12 bg-accent/10 rounded-full" />
      </div>

      {/* Side decorations - right */}
      <div className="absolute right-8 top-2/3 -translate-y-1/2 hidden xl:flex flex-col gap-5 pointer-events-none items-end">
        <div className="w-1 h-12 bg-accent/10 rounded-full" />
        <div className="w-1.5 h-1.5 rounded-full bg-primary/15" />
        <div className="w-1 h-14 bg-accent/15 rounded-full" />
        <div className="w-1.5 h-1.5 rounded-full bg-accent/20" />
        <div className="w-1 h-8 bg-primary/10 rounded-full ml-1" />
      </div>

      {/* Small floating quote marks */}
      <div className="absolute left-[15%] top-[25%] opacity-[0.04] pointer-events-none hidden lg:block">
        <Quote className="w-16 h-16 text-primary rotate-180" />
      </div>
      <div className="absolute right-[12%] bottom-[20%] opacity-[0.04] pointer-events-none hidden lg:block">
        <Quote className="w-20 h-20 text-primary" />
      </div>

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
            fill="#fafaf9"
          />
        </svg>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-12 md:mb-16 text-center">
          <SectionTitle
            title="Ce spun oamenii"
            subtitle="Povești și experiențe reale de la elevii, absolvenții și părinții care fac parte din comunitatea noastră"
            alignment="center"
            accent="gold"
          />
        </div>

        {/* Testimonials - Overlapping Cascade + Diamond Layout */}
        <div className="relative max-w-5xl mx-auto">
          {/* Desktop: Diamond stagger */}
          <div className="hidden md:block">
            {/* Top row - 2 cards */}
            <div className="grid grid-cols-2 gap-8 mb-6">
              {testimonials.slice(0, 2).map((testimonial: typeof testimonials[number], index: number) => (
                <div
                  key={testimonial.id}
                  ref={setCardRef(index)}
                  style={{ perspective: "1200px" }}
                  className={cn(
                    index === 0 ? "translate-x-4" : "-translate-x-4"
                  )}
                >
                  <article
                    className="group relative bg-white border border-border/70 p-6 sm:p-8 h-full flex flex-col transition-all duration-500 hover:-translate-y-2 hover:shadow-xl hover:shadow-accent/[0.03] hover:border-accent/30 hover:z-20 z-10"
                    style={{
                      borderRadius: "24px 6px 20px 10px",
                    }}
                  >
                    {/* Speech bubble tail - bottom right */}
                    <div
                      className="absolute -bottom-3 right-8 w-0 h-0"
                      style={{
                        borderLeft: "12px solid transparent",
                        borderRight: "12px solid transparent",
                        borderTop: "14px solid #ffffff",
                        filter: "drop-shadow(0 2px 1px rgba(0,0,0,0.04))",
                      }}
                    />
                    <div
                      className="absolute -bottom-2.5 right-[33px] w-0 h-0"
                      style={{
                        borderLeft: "10px solid transparent",
                        borderRight: "10px solid transparent",
                        borderTop: "12px solid #ffffff",
                      }}
                    />

                    {/* Gold corner accent - top left */}
                    <div className="absolute top-0 left-0 w-12 h-12 border-t-2 border-l-2 border-accent/20 opacity-0 group-hover:opacity-100 transition-all duration-500 group-hover:w-14 group-hover:h-14 group-hover:border-accent/40"
                      style={{ borderTopLeftRadius: "22px 4px" }}
                    />

                    {/* Gold corner accent - bottom right */}
                    <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-accent/15 opacity-0 group-hover:opacity-100 transition-all duration-500 delay-75 group-hover:w-10 group-hover:h-10"
                      style={{ borderBottomRightRadius: "18px 8px" }}
                    />

                    {/* Subtle card glow on hover */}
                    <div
                      className="absolute inset-0 bg-accent/[0.02] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                      style={{ borderRadius: "24px 6px 20px 10px" }}
                    />

                    {/* Stars */}
                    <div className="flex items-center gap-1 mb-6">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className="w-3.5 h-3.5 fill-accent/30 text-accent/30 group-hover:fill-accent/50 group-hover:text-accent/50 transition-all duration-300"
                          style={{ transitionDelay: `${i * 50}ms` }}
                        />
                      ))}
                    </div>

                    {/* Quote Text */}
                    <blockquote className="text-text-secondary text-sm leading-relaxed flex-1 mb-6">
                      <p className="relative">
                        <span className="absolute -top-1 -left-1 text-2xl text-primary/10 leading-none select-none group-hover:text-primary/20 transition-colors duration-500">
                          &ldquo;
                        </span>
                        <span className="relative z-10">{testimonial.quote}</span>
                        <span className="text-primary/10 text-2xl leading-none select-none group-hover:text-primary/20 transition-colors duration-500">
                          &rdquo;
                        </span>
                      </p>
                    </blockquote>

                    {/* Divider */}
                    <div className="w-full h-px bg-border/40 mb-5 group-hover:bg-accent/25 transition-all duration-500 group-hover:scale-x-105" />

                    {/* Author */}
                    <div className="flex items-center gap-4 group-hover:translate-x-1 transition-transform duration-300">
                      <div className="relative">
                        <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary/15 group-hover:scale-110 transition-all duration-300">
                          <span className="text-primary font-bold text-base sm:text-lg">
                            {testimonial.author.charAt(0)}
                          </span>
                        </div>
                        <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-accent border-2 border-white group-hover:scale-125 transition-transform duration-300" />
                      </div>
                      <div className="min-w-0">
                        <p className="font-semibold text-text-primary text-sm truncate group-hover:text-primary transition-colors duration-300">
                          {testimonial.author}
                        </p>
                        <p className="text-xs text-text-secondary truncate">
                          {testimonial.role}
                        </p>
                      </div>
                    </div>
                  </article>
                </div>
              ))}
            </div>

            {/* Bottom row - 1 centered card overlapping */}
            <div className="flex justify-center -mt-14">
              {testimonials.slice(2, 3).map((testimonial: typeof testimonials[number], index: number) => (
                <div
                  key={testimonial.id}
                  ref={setCardRef(index + 2)}
                  style={{ perspective: "1200px" }}
                  className="w-full max-w-lg z-30"
                >
                  <article
                    className="group relative bg-white border border-accent/15 p-6 sm:p-8 h-full flex flex-col transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-accent/[0.04] hover:border-accent/40 shadow-lg z-30"
                    style={{
                      borderRadius: "20px 28px 14px 26px",
                    }}
                  >
                    {/* Speech bubble tail - bottom left */}
                    <div
                      className="absolute -bottom-3 left-10 w-0 h-0"
                      style={{
                        borderLeft: "14px solid transparent",
                        borderRight: "14px solid transparent",
                        borderTop: "16px solid #ffffff",
                        filter: "drop-shadow(0 2px 1px rgba(0,0,0,0.05))",
                      }}
                    />

                    {/* Gold corner accents - all four corners */}
                    <div className="absolute top-0 left-0 w-14 h-14 border-t-2 border-l-2 border-accent/30 group-hover:border-accent/50 group-hover:w-16 group-hover:h-16 transition-all duration-500"
                      style={{ borderTopLeftRadius: "18px 26px" }}
                    />
                    <div className="absolute top-0 right-0 w-10 h-10 border-t-2 border-r-2 border-accent/15 group-hover:border-accent/30 group-hover:w-12 group-hover:h-12 transition-all duration-500 delay-75"
                      style={{ borderTopRightRadius: "26px 12px" }}
                    />
                    <div className="absolute bottom-0 left-0 w-10 h-10 border-b-2 border-l-2 border-accent/15 group-hover:border-accent/30 group-hover:w-12 group-hover:h-12 transition-all duration-500 delay-75"
                      style={{ borderBottomLeftRadius: "12px 24px" }}
                    />
                    <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-accent/10 group-hover:border-accent/25 group-hover:w-10 group-hover:h-10 transition-all duration-500 delay-150"
                      style={{ borderBottomRightRadius: "12px 18px" }}
                    />

                    {/* Subtle card glow */}
                    <div
                      className="absolute inset-0 bg-accent/[0.03] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                      style={{ borderRadius: "20px 28px 14px 26px" }}
                    />

                    {/* Stars */}
                    <div className="flex items-center gap-1 mb-6">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className="w-3.5 h-3.5 fill-accent/40 text-accent/40 group-hover:fill-accent/60 group-hover:text-accent/60 transition-all duration-300"
                          style={{ transitionDelay: `${i * 50}ms` }}
                        />
                      ))}
                    </div>

                    {/* Quote Text */}
                    <blockquote className="text-text-secondary text-sm sm:text-base leading-relaxed flex-1 mb-6">
                      <p className="relative">
                        <span className="absolute -top-1 -left-1 text-2xl sm:text-3xl text-primary/12 leading-none select-none group-hover:text-primary/25 transition-colors duration-500">
                          &ldquo;
                        </span>
                        <span className="relative z-10">{testimonial.quote}</span>
                        <span className="text-primary/12 text-2xl sm:text-3xl leading-none select-none group-hover:text-primary/25 transition-colors duration-500">
                          &rdquo;
                        </span>
                      </p>
                    </blockquote>

                    {/* Divider */}
                    <div className="w-full h-px bg-border/40 mb-5 group-hover:bg-accent/30 transition-all duration-500 group-hover:scale-x-105" />

                    {/* Author */}
                    <div className="flex items-center gap-4 group-hover:translate-x-1 transition-transform duration-300">
                      <div className="relative">
                        <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary/15 group-hover:scale-110 transition-all duration-300">
                          <span className="text-primary font-bold text-base sm:text-lg">
                            {testimonial.author.charAt(0)}
                          </span>
                        </div>
                        <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-accent border-2 border-white group-hover:scale-125 transition-transform duration-300" />
                      </div>
                      <div className="min-w-0">
                        <p className="font-semibold text-text-primary text-sm sm:text-base truncate group-hover:text-primary transition-colors duration-300">
                          {testimonial.author}
                        </p>
                        <p className="text-xs sm:text-sm text-text-secondary truncate">
                          {testimonial.role}
                        </p>
                      </div>
                    </div>
                  </article>
                </div>
              ))}
            </div>
          </div>

          {/* Mobile: Stacked with slight overlap */}
          <div className="md:hidden flex flex-col gap-0">
            {testimonials.map((testimonial: typeof testimonials[number], index: number) => (
              <div
                key={testimonial.id}
                ref={setCardRef(index)}
                style={{ perspective: "1200px" }}
                className={cn(index > 0 && "-mt-4")}
              >
                <article
                  className="group relative bg-white border border-border/70 p-6 h-full flex flex-col transition-all duration-500 hover:-translate-y-2 hover:shadow-xl hover:shadow-accent/[0.03] hover:border-accent/25 hover:z-50 shadow-sm"
                  style={{
                    borderRadius: "20px 4px 16px 8px",
                  }}
                >
                  {/* Speech bubble tail - bottom right (smaller) */}
                  <div
                    className="absolute -bottom-2 right-6 w-0 h-0"
                    style={{
                      borderLeft: "8px solid transparent",
                      borderRight: "8px solid transparent",
                      borderTop: "10px solid #ffffff",
                      filter: "drop-shadow(0 1px 1px rgba(0,0,0,0.03))",
                    }}
                  />

                  <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-accent/20 opacity-0 group-hover:opacity-100 transition-all duration-500"
                    style={{ borderTopLeftRadius: "18px 2px" }}
                  />
                  <div className="absolute bottom-0 right-0 w-6 h-6 border-b-2 border-r-2 border-accent/10 opacity-0 group-hover:opacity-100 transition-all duration-500 delay-75"
                    style={{ borderBottomRightRadius: "14px 6px" }}
                  />

                  <div className="flex items-center gap-1 mb-5">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-3 h-3 fill-accent/30 text-accent/30 group-hover:fill-accent/50 group-hover:text-accent/50 transition-all duration-300"
                        style={{ transitionDelay: `${i * 50}ms` }}
                      />
                    ))}
                  </div>

                  <blockquote className="text-text-secondary text-sm leading-relaxed flex-1 mb-5">
                    <p className="relative">
                      <span className="absolute -top-1 -left-1 text-xl text-primary/10 leading-none select-none">
                        &ldquo;
                      </span>
                      <span className="relative z-10">{testimonial.quote}</span>
                      <span className="text-primary/10 text-xl leading-none select-none">
                        &rdquo;
                      </span>
                    </p>
                  </blockquote>

                  <div className="w-full h-px bg-border/40 mb-4 group-hover:bg-accent/20 transition-colors duration-500" />

                  <div className="flex items-center gap-3 group-hover:translate-x-1 transition-transform duration-300">
                    <div className="relative">
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary/15 group-hover:scale-110 transition-all duration-300">
                        <span className="text-primary font-bold text-sm">
                          {testimonial.author.charAt(0)}
                        </span>
                      </div>
                      <div className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-accent border-2 border-white" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-semibold text-text-primary text-sm truncate group-hover:text-primary transition-colors duration-300">
                        {testimonial.author}
                      </p>
                      <p className="text-xs text-text-secondary truncate">
                        {testimonial.role}
                      </p>
                    </div>
                  </div>
                </article>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}