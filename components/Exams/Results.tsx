"use client";

import React, { useState } from "react";
import { BarChart3, TrendingUp, Star } from "lucide-react";
import { cn } from "@/lib/utils";
import SectionTitle from "@/components/ui/SectionTitle";
import FadeUp from "@/components/animations/FadeUp";
import { bacResults } from "@/lib/data/exams/results";

export default function Results() {
  const [activeYear, setActiveYear] = useState(0);
  const currentResults = bacResults[activeYear];

  return (
    <section id="rezultate" className="py-20 md:py-28 bg-background">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          title="Rezultate BAC"
          subtitle="Performanțele constante ale elevilor noștri la examenul de Bacalaureat"
          alignment="center"
          accent="gold"
          className="mb-12"
        />

        {/* Year Selector */}
        <FadeUp>
          <div className="flex items-center justify-center gap-3 mb-12">
            {bacResults.map((result: typeof bacResults[number], index: number) => (
              <button
                key={result.year}
                onClick={() => setActiveYear(index)}
                className={cn(
                  "px-6 py-3 rounded-xl text-sm font-semibold transition-all duration-300",
                  index === activeYear
                    ? "bg-primary text-white shadow-md shadow-primary/20"
                    : "bg-white text-text-secondary hover:bg-gray-100 border border-border"
                )}
              >
                {result.year}
              </button>
            ))}
          </div>
        </FadeUp>

        {/* Results */}
        {currentResults && (
          <div className="grid sm:grid-cols-3 gap-6 mb-10">
            <FadeUp key={`pass-${activeYear}`} delay={0.1}>
              <div className="bg-white rounded-2xl border border-border p-6 sm:p-8 shadow-sm text-center group hover:-translate-y-1 transition-all duration-300">
                <div className="w-14 h-14 rounded-xl bg-emerald-100 flex items-center justify-center mx-auto mb-4">
                  <TrendingUp className="w-7 h-7 text-emerald-600" />
                </div>
                <p className="text-4xl font-bold text-emerald-600 mb-2">
                  {currentResults.passRate}
                </p>
                <p className="text-sm text-text-secondary">Rată de promovare</p>
              </div>
            </FadeUp>

            <FadeUp key={`top-${activeYear}`} delay={0.15}>
              <div className="bg-white rounded-2xl border border-border p-6 sm:p-8 shadow-sm text-center group hover:-translate-y-1 transition-all duration-300">
                <div className="w-14 h-14 rounded-xl bg-accent/20 flex items-center justify-center mx-auto mb-4">
                  <Star className="w-7 h-7 text-accent" />
                </div>
                <p className="text-4xl font-bold text-accent mb-2">
                  {currentResults.topScore}
                </p>
                <p className="text-sm text-text-secondary">Cea mai mare medie</p>
              </div>
            </FadeUp>

            <FadeUp key={`avg-${activeYear}`} delay={0.2}>
              <div className="bg-white rounded-2xl border border-border p-6 sm:p-8 shadow-sm text-center group hover:-translate-y-1 transition-all duration-300">
                <div className="w-14 h-14 rounded-xl bg-blue-100 flex items-center justify-center mx-auto mb-4">
                  <BarChart3 className="w-7 h-7 text-blue-600" />
                </div>
                <p className="text-4xl font-bold text-blue-600 mb-2">
                  {currentResults.averageScore}
                </p>
                <p className="text-sm text-text-secondary">Media generală</p>
              </div>
            </FadeUp>
          </div>
        )}

        {/* Highlights */}
        {currentResults && (
          <FadeUp key={`highlights-${activeYear}`} delay={0.25}>
            <div className="bg-white rounded-2xl border border-border p-6 sm:p-8 shadow-sm">
              <h3 className="text-lg font-bold text-text-primary mb-4 flex items-center gap-3">
                <Star className="w-5 h-5 text-accent " />
                Realizări notabile
              </h3>
              <ul className="space-y-3">
                {currentResults.highlights.map((highlight: string) => (
                  <li
                    key={highlight}
                    className="flex items-start gap-3 text-text-secondary"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2 shrink-0" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>
          </FadeUp>
        )}
      </div>
    </section>
  );
}