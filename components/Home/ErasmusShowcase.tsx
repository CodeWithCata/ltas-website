"use client";

import React, { useRef, useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { MapPin, Users, Calendar, ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import SectionTitle from "@/components/ui/SectionTitle";
import FadeUp from "@/components/animations/FadeUp";
import { erasmusProjects } from "@/lib/data/home/erasmus";

// Triple the array for infinite feel
const infiniteProjects = [...erasmusProjects, ...erasmusProjects, ...erasmusProjects];

export default function ErasmusShowcase() {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const autoScrollIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovering, setIsHovering] = useState(false);
  const isResettingRef = useRef(false);

  const cardWidth = 404;
  const cardGap = 24;
  const singleSetWidth = erasmusProjects.length * (cardWidth + cardGap);

  const checkScrollBounds = useCallback(() => {
    const container = scrollContainerRef.current;
    if (!container || isResettingRef.current) return;

    setCanScrollLeft(container.scrollLeft > 10);
    setCanScrollRight(true); // Always can scroll right in infinite mode

    const rawIndex = Math.round(container.scrollLeft / (cardWidth + cardGap));
    setActiveIndex(rawIndex % erasmusProjects.length);
  }, []);

  // Infinite loop logic
  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const handleScroll = () => {
      if (isResettingRef.current) return;

      const scrollLeft = container.scrollLeft;

      // If scrolled past the second set, jump back to same position in first set
      if (scrollLeft >= singleSetWidth * 2 - 10) {
        isResettingRef.current = true;
        container.scrollLeft = scrollLeft - singleSetWidth;
        // Use requestAnimationFrame to let the browser paint before unblocking
        requestAnimationFrame(() => {
          isResettingRef.current = false;
        });
      }

      // If scrolled before the second set (near start), jump forward
      if (scrollLeft < singleSetWidth - 10 && scrollLeft < 50) {
        isResettingRef.current = true;
        container.scrollLeft = scrollLeft + singleSetWidth;
        requestAnimationFrame(() => {
          isResettingRef.current = false;
        });
      }

      checkScrollBounds();
    };

    container.addEventListener("scroll", handleScroll, { passive: true });
    return () => container.removeEventListener("scroll", handleScroll);
  }, [checkScrollBounds, singleSetWidth]);

  // Auto-scroll - pauses on hover
  useEffect(() => {
    if (isHovering) return;

    autoScrollIntervalRef.current = setInterval(() => {
      const container = scrollContainerRef.current;
      if (!container || isResettingRef.current) return;

      container.scrollBy({ left: cardWidth + cardGap, behavior: "smooth" });
      setTimeout(checkScrollBounds, 500);
    }, 2200);

    return () => {
      if (autoScrollIntervalRef.current) clearInterval(autoScrollIntervalRef.current);
    };
  }, [isHovering, checkScrollBounds]);

  // Set initial scroll position to middle set
  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    container.scrollLeft = singleSetWidth;
  }, [singleSetWidth]);

  useEffect(() => {
    window.addEventListener("resize", checkScrollBounds);
    return () => window.removeEventListener("resize", checkScrollBounds);
  }, [checkScrollBounds]);

  const scroll = (direction: "left" | "right") => {
    if (!scrollContainerRef.current) return;
    const container = scrollContainerRef.current;
    const scrollAmount = cardWidth + cardGap;

    container.scrollBy({
      left: direction === "left" ? -scrollAmount : scrollAmount,
      behavior: "smooth",
    });

    setTimeout(checkScrollBounds, 500);
  };

  return (
    <section className="py-20 md:py-28 bg-white overflow-hidden relative">
      {/* Gold ring decoration */}
      <div className="absolute -top-32 -left-32 w-[350px] h-[350px] rounded-full border border-accent/[0.05] pointer-events-none" />
      <div className="absolute -bottom-20 -right-20 w-[280px] h-[280px] rounded-full border border-primary/[0.04] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12 md:mb-16">
        <FadeUp>
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6">
            <SectionTitle
              title="Erasmus+ & Proiecte"
              subtitle="Colaborăm cu școli din întreaga Europă pentru a oferi elevilor noștri experiențe internaționale valoroase"
              alignment="left"
              accent="gold"
            />
        
          </div>
        </FadeUp>
      </div>

  {/* Carousel */}
<div
  className="relative group/carousel"
  onMouseEnter={() => setIsHovering(true)}
  onMouseLeave={() => setIsHovering(false)}
>
  {/* Fade edges */}
  <div className="absolute left-0 top-0 bottom-4 w-12 sm:w-24 bg-gradient-to-r from-white via-white/80 to-transparent z-10 pointer-events-none" />
  <div className="absolute right-0 top-0 bottom-4 w-12 sm:w-24 bg-gradient-to-r from-transparent via-white/80 to-white z-10 pointer-events-none" />

  {/* Left Arrow - positioned over the carousel */}
  <button
    onClick={() => scroll("left")}
    className="absolute left-6 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white/90 backdrop-blur-sm border border-border shadow-lg text-text-secondary hover:text-primary hover:border-primary/30 hover:bg-white hover:shadow-xl opacity-0 group-hover/carousel:opacity-100 transition-all duration-300 flex items-center justify-center"
    aria-label="Derulați la stânga"
  >
    <ChevronLeft className="w-5 h-5" />
  </button>

  {/* Right Arrow - positioned over the carousel */}
  <button
    onClick={() => scroll("right")}
    className="absolute right-6 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white/90 backdrop-blur-sm border border-border shadow-lg text-text-secondary hover:text-primary hover:border-primary/30 hover:bg-white hover:shadow-xl opacity-0 group-hover/carousel:opacity-100 transition-all duration-300 flex items-center justify-center"
    aria-label="Derulați la dreapta"
  >
    <ChevronRight className="w-5 h-5" />
  </button>

  <div
    ref={scrollContainerRef}
    className="flex gap-6 px-8 sm:px-12 lg:px-[calc((100vw-1280px)/2+48px)] overflow-x-auto scrollbar-hide pb-4 cursor-grab active:cursor-grabbing"
    style={{
      scrollbarWidth: "none",
      msOverflowStyle: "none",
      WebkitOverflowScrolling: "touch",
    }}
  >
    {infiniteProjects.map((project, index) => (
      <div
        key={`${project.id}-${index}`}
        className="shrink-0 w-[82vw] sm:w-[380px] lg:w-[404px]"
      >
        <FadeUp delay={(index % erasmusProjects.length) * 0.06}>
          <div className="group relative bg-surface rounded-2xl border border-border/60 shadow-sm hover:shadow-xl hover:shadow-black/[0.04] hover:border-accent/20 transition-all duration-500 overflow-hidden h-full flex flex-col">
            {/* Image */}
            <div className="relative aspect-[16/10] overflow-hidden">
              <Image
                src={project.image}
                alt={`${project.title} - ${project.country}`}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 640px) 82vw, 404px"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                <span className="bg-white/90 backdrop-blur-sm rounded-full px-3 py-1.5 text-xs font-semibold shadow-sm flex items-center gap-1.5">
                  <span>{project.flag}</span>
                  <span className="text-text-primary">{project.country}</span>
                </span>
                <span className="bg-primary/90 backdrop-blur-sm rounded-full px-3 py-1.5 text-xs font-semibold text-white shadow-sm">
                  {project.year}
                </span>
              </div>
            </div>

            {/* Content */}
            <div className="p-6 flex flex-col flex-1">
              <div className="flex items-center gap-3 text-[11px] text-text-secondary mb-4">
                <span className="flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5" />
                  {project.year}
                </span>
                <span className="w-1 h-1 rounded-full bg-border" />
                <span className="flex items-center gap-1.5">
                  <Users className="w-3.5 h-3.5" />
                  {project.participants} elevi
                </span>
              </div>

              <h3 className="text-lg font-bold text-text-primary mb-2 group-hover:text-primary transition-colors duration-300 line-clamp-2">
                {project.title}
              </h3>

              <div className="flex items-center gap-1.5 text-xs text-text-secondary mb-3">
                <MapPin className="w-3.5 h-3.5 shrink-0" />
                <span>{project.country}</span>
              </div>

              <p className="text-sm text-text-secondary leading-relaxed line-clamp-3 mt-auto">
                {project.description}
              </p>

              <div className="mt-5 h-0.5 w-0 group-hover:w-full bg-gradient-to-r from-accent/60 to-accent/10 transition-all duration-700 rounded-full" />
            </div>
          </div>
        </FadeUp>
      </div>
    ))}
  </div>
</div>

      {/* Mobile dots */}
      <div className="flex items-center justify-center gap-2 mt-6 sm:hidden">
        {erasmusProjects.map((_, i) => (
          <button
            key={i}
            onClick={() => {
              if (!scrollContainerRef.current) return;
              const container = scrollContainerRef.current;
              const targetLeft = singleSetWidth + i * (cardWidth + cardGap);
              container.scrollTo({ left: targetLeft, behavior: "smooth" });
              setActiveIndex(i);
            }}
            className={cn(
              "rounded-full transition-all duration-300",
              i === activeIndex
                ? "bg-primary w-5 h-1.5"
                : "bg-border w-1.5 h-1.5"
            )}
            aria-label={`Mergi la proiectul ${i + 1}`}
          />
        ))}
      </div>
    </section>
  );
}