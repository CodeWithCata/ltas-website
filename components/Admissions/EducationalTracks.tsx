  import React from "react";
  import { ArrowRight, TrendingUp } from "lucide-react";
  import { cn } from "@/lib/utils";
  import SectionTitle from "@/components/ui/SectionTitle";
  import FadeUp from "@/components/animations/FadeUp";
  import { educationalTracks, type EducationalTrack } from "@/lib/data/admissions/tracks";

  const colorMap: Record<string, { bg: string; iconBg: string; iconColor: string; border: string; badge: string; hoverBorder: string }> = {
    primary: {
      bg: "bg-white",
      iconBg: "bg-primary/10",
      iconColor: "text-primary",
      border: "border-primary/10",
      badge: "bg-primary text-white",
      hoverBorder: "hover:border-primary/30",
    },
    emerald: {
      bg: "bg-white",
      iconBg: "bg-emerald-100",
      iconColor: "text-emerald-600",
      border: "border-emerald-100",
      badge: "bg-emerald-600 text-white",
      hoverBorder: "hover:border-emerald-300",
    },
    purple: {
      bg: "bg-white",
      iconBg: "bg-purple-100",
      iconColor: "text-purple-600",
      border: "border-purple-100",
      badge: "bg-purple-600 text-white",
      hoverBorder: "hover:border-purple-300",
    },
    amber: {
      bg: "bg-white",
      iconBg: "bg-amber-100",
      iconColor: "text-amber-600",
      border: "border-amber-100",
      badge: "bg-amber-600 text-white",
      hoverBorder: "hover:border-amber-300",
    },
    blue: {
      bg: "bg-white",
      iconBg: "bg-blue-100",
      iconColor: "text-blue-600",
      border: "border-blue-100",
      badge: "bg-blue-600 text-white",
      hoverBorder: "hover:border-blue-300",
    },
  };

  export default function EducationalTracks() {
    return (
      <section id="tracks" className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            title="Specializări disponibile"
            subtitle="Alege programul care ți se potrivește dintre cele cinci specializări oferite"
            alignment="center"
            accent="gold"
            className="mb-16"
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {educationalTracks.map((track: typeof educationalTracks[number], index: number) => {
              const colors = colorMap[track.color];

              return (
                <FadeUp key={track.id} delay={index * 0.08}>
                  <a
                    href={`/academic#${track.id}`}
                    className={cn(
                      "group block rounded-2xl border p-6 sm:p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg",
                      colors.border,
                      colors.hoverBorder
                    )}
                  >
                    {/* Badge */}
                    <div className="flex items-center justify-between mb-5">
                      <span className={cn("text-xs font-semibold px-3 py-1 rounded-full", colors.badge)}>
                        {track.profile}
                      </span>
                      <span className="text-xs text-text-secondary bg-gray-100 px-3 py-1 rounded-full">
                        {track.spots} locuri
                      </span>
                    </div>

                    <h3 className="text-xl font-bold text-text-primary mb-3 group-hover:text-primary transition-colors">
                      {track.title}
                    </h3>
                    <p className="text-text-secondary text-sm leading-relaxed mb-5">
                      {track.description}
                    </p>

                    {/* Subjects */}
                    <div className="space-y-1.5 mb-6">
                      {track.subjects.map((subject: string) => (
                        <div key={subject} className="flex items-center gap-2 text-sm text-text-secondary">
                          <div className="w-1.5 h-1.5 rounded-full bg-primary/40" />
                          <span>{subject}</span>
                        </div>
                      ))}
                    </div>

                    {/* Cutoff */}
                    <div className="flex items-center justify-between pt-5 border-t border-border">
                      <div className="flex items-center gap-2">
                        <TrendingUp className="w-4 h-4 text-text-secondary" />
                        <span className="text-sm text-text-secondary">
                          Ultima medie 2025: <span className="font-bold text-text-primary">{track.cutoff2025}</span>
                        </span>
                      </div>
                      <ArrowRight className="w-4 h-4 text-primary group-hover:translate-x-1 transition-transform" />
                    </div>
                  </a>
                </FadeUp>
              );
            })}
          </div>
        </div>
      </section>
    );
  }