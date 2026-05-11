"use client";

import React, { useState } from "react";
import { Clock, MapPin, User, ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import SectionTitle from "@/components/ui/SectionTitle";
import FadeUp from "@/components/animations/FadeUp";
import { sampleSchedule } from "@/lib/data/academic/schedule";

const DAYS_OF_WEEK = ["Luni", "Marți", "Miercuri", "Joi", "Vineri"];

export default function Schedule() {
  const [activeDay, setActiveDay] = useState(0);
  const currentSchedule = sampleSchedule.schedule[activeDay] || sampleSchedule.schedule[0];

  const goToPrevDay = () => {
    setActiveDay((prev) => (prev > 0 ? prev - 1 : sampleSchedule.schedule.length - 1));
  };

  const goToNextDay = () => {
    setActiveDay((prev) => (prev < sampleSchedule.schedule.length - 1 ? prev + 1 : 0));
  };

  return (
    <section id="schedule" className="py-20 md:py-28 bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          title="Orar"
          subtitle="Consultați orarul pentru fiecare zi a săptămânii. Exemplu: clasa XII-A, Matematică-Informatică"
          alignment="center"
          accent="gold"
          className="mb-12"
        />

        <FadeUp>
          <div className="bg-background rounded-2xl border border-border shadow-sm overflow-hidden">
            {/* Class Info */}
            <div className="p-6 border-b border-border bg-white">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-bold text-text-primary">
                    {sampleSchedule.className}
                  </h3>
                  <p className="text-sm text-text-secondary">{sampleSchedule.specialization}</p>
                </div>
                <span className="text-xs font-medium text-primary bg-primary/10 px-3 py-1.5 rounded-full">
                  Orar 2025-2026
                </span>
              </div>
            </div>

            {/* Day Selector */}
            <div className="flex items-center justify-between px-4 py-3 bg-white border-b border-border">
              <button
                onClick={goToPrevDay}
                className="p-2 rounded-lg hover:bg-gray-100 transition-colors text-text-secondary"
                aria-label="Ziua precedentă"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-1">
                {DAYS_OF_WEEK.map((day, idx) => (
                  <button
                    key={day}
                    onClick={() => setActiveDay(idx)}
                    disabled={idx >= sampleSchedule.schedule.length}
                    className={cn(
                      "px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300",
                      idx === activeDay
                        ? "bg-primary text-white shadow-sm"
                        : idx >= sampleSchedule.schedule.length
                        ? "text-text-secondary/30 cursor-not-allowed"
                        : "text-text-secondary hover:bg-gray-100"
                    )}
                  >
                    {day.slice(0, 3)}
                  </button>
                ))}
              </div>

              <button
                onClick={goToNextDay}
                className="p-2 rounded-lg hover:bg-gray-100 transition-colors text-text-secondary"
                aria-label="Ziua următoare"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            {/* Periods */}
            <div className="divide-y divide-border">
              {currentSchedule.periods.map((period: typeof currentSchedule.periods[number], index: number) => (
                <div
                  key={index}
                  className={cn(
                    "flex items-center gap-4 sm:gap-6 p-4 sm:p-5 transition-colors hover:bg-white",
                    index % 2 === 0 ? "bg-transparent" : "bg-white/50"
                  )}
                >
                  {/* Time */}
                  <div className="flex items-center gap-2 text-sm font-medium text-primary min-w-[100px] sm:min-w-[140px]">
                    <Clock className="w-4 h-4 shrink-0" />
                    <span>{period.time}</span>
                  </div>

                  {/* Subject */}
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-text-primary truncate">{period.subject}</p>
                    <div className="flex items-center gap-3 mt-1 text-xs text-text-secondary">
                      <span className="flex items-center gap-1">
                        <User className="w-3 h-3" />
                        {period.teacher}
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3 h-3" />
                        {period.room}
                      </span>
                    </div>
                  </div>

                  {/* Period Number */}
                  <span className="text-xs font-medium text-text-secondary bg-gray-100 px-2.5 py-1 rounded-full shrink-0">
                    {index + 1}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}