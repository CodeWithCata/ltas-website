import React from "react";
import { Trophy, MapPin, Users, Calendar, Medal } from "lucide-react";
import { cn } from "@/lib/utils";
import SectionTitle from "@/components/ui/SectionTitle";
import FadeUp from "@/components/animations/FadeUp";
import { olympiads, type Olympiad } from "@/lib/data/exams/olympiads";

export default function Olympiads() {
  return (
    <section id="olimpiade" className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          title="Olimpiade școlare"
          subtitle="Elevii noștri participă anual la competiții de excelență la nivel județean, național și internațional"
          alignment="center"
          accent="gold"
          className="mb-16"
        />

        <div className="grid md:grid-cols-3 gap-6 md:gap-8">
          {olympiads.map((olympiad: typeof olympiads[number], index: number) => (
            <FadeUp key={olympiad.id} delay={index * 0.1}>
              <div className="bg-background rounded-2xl border border-border p-6 sm:p-8 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 group">
                {/* Header */}
                <div className="flex items-center justify-between mb-5">
                  <div className="w-12 h-12 rounded-xl bg-accent/20 flex items-center justify-center">
                    <Trophy className="w-6 h-6 text-accent" />
                  </div>
                  <span className="text-xs font-semibold text-primary bg-primary/10 px-3 py-1 rounded-full">
                    {olympiad.level}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-text-primary mb-4 group-hover:text-primary transition-colors">
                  {olympiad.subject}
                </h3>

                {/* Details */}
                <div className="space-y-3 mb-6">
                  <div className="flex items-center gap-2 text-sm text-text-secondary">
                    <Calendar className="w-4 h-4" />
                    <span>{olympiad.date}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-text-secondary">
                    <MapPin className="w-4 h-4" />
                    <span>{olympiad.location}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-text-secondary">
                    <Users className="w-4 h-4" />
                    <span>{olympiad.students} elevi participanți</span>
                  </div>
                </div>

                {/* Achievements */}
                <div className="pt-5 border-t border-border">
                  <h4 className="flex items-center gap-2 text-sm font-semibold text-text-primary mb-3">
                    <Medal className="w-4 h-4 text-accent" />
                    Rezultate
                  </h4>
                  <ul className="space-y-2">
                    {olympiad.achievements.map((achievement: string) => (
                      <li
                        key={achievement}
                        className="flex items-center gap-2 text-sm text-text-secondary"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                        {achievement}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}