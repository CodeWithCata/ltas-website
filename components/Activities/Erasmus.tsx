"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { MapPin, Users, Calendar, Globe, ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import SectionTitle from "@/components/ui/SectionTitle";
import FadeUp from "@/components/animations/FadeUp";
import { erasmusActivities } from "@/lib/data/activities/erasmus";

export default function Erasmus() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (!scrollRef.current) return;
    const amount = 400;
    scrollRef.current.scrollBy({
      left: direction === "left" ? -amount : amount,
      behavior: "smooth",
    });
  };

  return (
    <section id="erasmus" className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6">
          <SectionTitle
            title="Erasmus+"
            subtitle="Proiecte europene care deschid orizonturi și creează conexiuni internaționale valoroase"
            alignment="left"
            accent="gold"
          />
          <div className="hidden sm:flex items-center gap-2">
            <button
              onClick={() => scroll("left")}
              className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-text-secondary hover:text-primary hover:border-primary/30 hover:bg-primary/5 transition-all"
              aria-label="Derulați la stânga"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={() => scroll("right")}
              className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-text-secondary hover:text-primary hover:border-primary/30 hover:bg-primary/5 transition-all"
              aria-label="Derulați la dreapta"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Horizontal Scroll */}
      <div
        ref={scrollRef}
        className="flex gap-6 px-4 sm:px-6 lg:px-8 overflow-x-auto snap-x snap-mandatory pb-4"
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
      >
        {erasmusActivities.map((activity: typeof erasmusActivities[number], index: number) => (
          <div
            key={activity.id}
            className="shrink-0 w-[85vw] sm:w-[380px] lg:w-[420px] snap-start"
          >
            <FadeUp delay={index * 0.08}>
              <div className="bg-background rounded-2xl border border-border shadow-sm hover:shadow-md transition-shadow duration-300 overflow-hidden group h-full flex flex-col">
                {/* Image */}
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={activity.image}
                    alt={`${activity.title} - ${activity.country}`}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 640px) 85vw, 420px"
                  />
                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm rounded-lg px-3 py-1.5 text-sm font-semibold shadow-sm flex items-center gap-1.5">
                    <span>{activity.flag}</span>
                    <span className="text-text-primary">{activity.country}</span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 flex-1 flex flex-col">
                  <div className="flex items-center gap-4 text-xs text-text-secondary mb-3">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      {activity.year}
                    </span>
                    <span className="flex items-center gap-1">
                      <Users className="w-3.5 h-3.5" />
                      {activity.participants} elevi
                    </span>
                    <span className="flex items-center gap-1">
                      <Globe className="w-3.5 h-3.5" />
                      {activity.duration}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-text-primary mb-3 group-hover:text-primary transition-colors">
                    {activity.title}
                  </h3>
                  <p className="text-text-secondary text-sm leading-relaxed mb-5 flex-1">
                    {activity.description}
                  </p>

                  {/* Objectives */}
                  <div className="pt-5 border-t border-border">
                    <h4 className="text-xs font-semibold text-text-secondary uppercase tracking-wider mb-3">
                      Obiective
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {activity.objectives.map((obj: string) => (
                        <span
                          key={obj}
                          className="text-xs font-medium text-primary bg-primary/5 px-2.5 py-1 rounded-lg"
                        >
                          {obj}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </FadeUp>
          </div>
        ))}
      </div>

      <div className="sm:hidden text-center mt-6 text-text-secondary text-sm">
        Derulați orizontal pentru a vedea toate proiectele →
      </div>
    </section>
  );
}