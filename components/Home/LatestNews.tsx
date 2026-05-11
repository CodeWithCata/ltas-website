"use client";

import React, { useRef, useEffect } from "react";
import { ArrowRight } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SectionTitle from "@/components/ui/SectionTitle";
import NewsCard from "@/components/ui/NewsCard";
import Button from "@/components/ui/Button";
import FadeUp from "@/components/animations/FadeUp";
import { latestNews } from "@/lib/data/home/news";

gsap.registerPlugin(ScrollTrigger);

export default function LatestNews() {
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    cardRefs.current.forEach((card, index) => {
      if (!card) return;

      gsap.fromTo(
        card,
        {
          opacity: 0,
          y: 60,
          scale: 0.95,
          rotateX: 5,
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          rotateX: 0,
          duration: 0.8,
          delay: index * 0.2,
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
    <section className="relative py-20 md:py-28 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-white" />
      <div
        className="absolute bottom-0 left-0 right-0 h-1/2"
        style={{
          background: "linear-gradient(to bottom, transparent 0%, rgba(153,27,27,0.012) 100%)",
        }}
      />

      {/* Gold dot pattern */}
      <div
        className="absolute inset-0 opacity-[0.02] pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(circle, #eab308 1px, transparent 1px)",
          backgroundSize: "20px 20px",
        }}
      />

      {/* Gold vertical edge stripe */}
      <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-accent/12 hidden sm:block" />

      {/* Curved entrance */}
      <div className="absolute top-0 left-0 right-0 z-10 pointer-events-none">
        <svg
          viewBox="0 0 1440 80"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-auto"
          preserveAspectRatio="none"
        >
          <path
            d="M0 0H1440V20C1200 70 960 70 720 50C480 30 240 20 0 40V0Z"
            fill="#fafaf9"
          />
        </svg>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <FadeUp>
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-12 md:mb-16">
            <SectionTitle
              title="Ultimele știri"
              subtitle="Rămâi la curent cu activitățile, performanțele și evenimentele liceului nostru"
              alignment="left"
            />
            <Button
              href="/news"
              variant="secondary"
              size="md"
              icon={<ArrowRight className="w-4 h-4" />}
              iconPosition="right"
            >
              Vezi toate știrile
            </Button>
          </div>
        </FadeUp>

        {/* News Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {latestNews.map((news, index) => (
            <div
              key={news.id}
              ref={setCardRef(index)}
              style={{ perspective: "1000px" }}
            >
              <NewsCard news={news} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}