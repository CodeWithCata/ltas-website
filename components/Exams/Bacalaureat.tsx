"use client";

import React, { useRef, useEffect } from "react";
import { Calendar, BookOpen, AlertCircle, Clock, FileText } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SectionTitle from "@/components/ui/SectionTitle";
import { bacalaureatInfo } from "@/lib/data/exams/bacalaureat";

gsap.registerPlugin(ScrollTrigger);

export default function Bacalaureat() {
  const calendarRef = useRef<HTMLDivElement>(null);
  const subjectsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (calendarRef.current) {
      gsap.fromTo(
        calendarRef.current,
        { opacity: 0, x: -30 },
        {
          opacity: 1,
          x: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: calendarRef.current,
            start: "top 85%",
            toggleActions: "play none none none",
          },
        }
      );
    }

    if (subjectsRef.current) {
      gsap.fromTo(
        subjectsRef.current,
        { opacity: 0, x: 30 },
        {
          opacity: 1,
          x: 0,
          duration: 0.8,
          delay: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: subjectsRef.current,
            start: "top 85%",
            toggleActions: "play none none none",
          },
        }
      );
    }

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return (
    <section id="bac" className="py-20 md:py-28 bg-white relative overflow-hidden">
      {/* Subtle grid */}
      <div
        className="absolute inset-0 opacity-[0.015] pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(rgba(153,27,27,0.15) 1px, transparent 1px),
            linear-gradient(90deg, rgba(153,27,27,0.15) 1px, transparent 1px)
          `,
          backgroundSize: "50px 50px",
        }}
      />

      {/* Large faded ring */}
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[400px] h-[400px] rounded-full border border-accent/[0.04] pointer-events-none translate-x-1/2" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          title="Bacalaureat 2026"
          subtitle="Tot ce trebuie să știi despre examenul de Bacalaureat: structură, calendar și resurse de pregătire"
          alignment="center"
          accent="gold"
          className="mb-16"
        />

        <div className="grid lg:grid-cols-3 gap-8 lg:gap-10">
          {/* Calendar Column */}
          <div ref={calendarRef} className="lg:col-span-1">
            <div className="bg-background rounded-2xl border border-border/70 p-6 sm:p-8 shadow-sm h-full">
              {/* Header */}
              <div className="flex items-center gap-3 mb-7">
                <div className="relative w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center">
                  <Calendar className="w-5 h-5 text-primary" />
                  <div className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-accent" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-text-primary">Calendar</h3>
                  <p className="text-xs text-text-secondary">Sesiunea iunie-iulie</p>
                </div>
              </div>

              {/* Timeline dates */}
              <div className="space-y-0">
                {bacalaureatInfo.schedule.map((item: typeof bacalaureatInfo.schedule[number], index: number) => (
                  <div key={index} className="relative flex gap-4 pb-6 last:pb-0 group">
                    {/* Connector line */}
                    {index < bacalaureatInfo.schedule.length - 1 && (
                      <div className="absolute left-[18px] top-10 bottom-0 w-px bg-border group-hover:bg-accent/40 transition-colors duration-300" />
                    )}

                    {/* Date badge */}
                    <div className="relative z-10 w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center text-center shrink-0 group-hover:bg-primary group-hover:text-white transition-all duration-300">
                      <span className="text-[10px] font-bold leading-tight">
                        {item.date.split(" ")[0]}
                      </span>
                    </div>

                    {/* Content */}
                    <div className="pt-1">
                      <p className="font-semibold text-text-primary text-sm group-hover:text-primary transition-colors duration-300">
                        {item.subject}
                      </p>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-[11px] text-text-secondary">{item.date}</span>
                        <span className="w-1 h-1 rounded-full bg-accent/40" />
                        <span className="text-[11px] text-text-secondary">{item.type}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Subjects Column */}
          <div ref={subjectsRef} className="lg:col-span-2">
            <div className="bg-background rounded-2xl border border-border/70 p-6 sm:p-8 shadow-sm">
              {/* Header */}
              <div className="flex items-center gap-3 mb-8">
                <div className="relative w-11 h-11 rounded-xl bg-accent/15 flex items-center justify-center">
                  <BookOpen className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-text-primary">Structura probelor</h3>
                  <p className="text-xs text-text-secondary">Discipline de examen</p>
                </div>
              </div>

              <div className="space-y-8">
                {/* Mandatory */}
                <div className="bg-white rounded-xl border border-border/50 p-5 hover:shadow-sm transition-shadow duration-300">
                  <h4 className="text-sm font-bold text-text-primary mb-4 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-primary" />
                    Probe obligatorii
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {bacalaureatInfo.subjects.mandatory.map((subject: string) => (
                      <span
                        key={subject}
                        className="text-sm font-medium text-primary bg-primary/5 px-4 py-2 rounded-xl border border-primary/10"
                      >
                        {subject}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Profile columns */}
                <div className="grid sm:grid-cols-2 gap-5">
                  {/* Real */}
                  <div className="bg-white rounded-xl border border-border/50 p-5 hover:shadow-sm transition-shadow duration-300">
                    <h4 className="text-sm font-bold text-text-primary mb-4 flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-blue-500" />
                      Profil Real
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {bacalaureatInfo.subjects.profile.real.map((subject: string) => (
                        <span
                          key={subject}
                          className="text-sm font-medium text-blue-700 bg-blue-50 px-4 py-2 rounded-xl border border-blue-100"
                        >
                          {subject}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Uman */}
                  <div className="bg-white rounded-xl border border-border/50 p-5 hover:shadow-sm transition-shadow duration-300">
                    <h4 className="text-sm font-bold text-text-primary mb-4 flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-purple-500" />
                      Profil Uman
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {bacalaureatInfo.subjects.profile.uman.map((subject: string) => (
                        <span
                          key={subject}
                          className="text-sm font-medium text-purple-700 bg-purple-50 px-4 py-2 rounded-xl border border-purple-100"
                        >
                          {subject}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Optional */}
                <div className="bg-white rounded-xl border border-border/50 p-5 hover:shadow-sm transition-shadow duration-300">
                  <h4 className="text-sm font-bold text-text-primary mb-4 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-500" />
                    Probe la alegere
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {bacalaureatInfo.subjects.optional.map((subject: string) => (
                      <span
                        key={subject}
                        className="text-sm font-medium text-text-secondary bg-gray-100/80 px-4 py-2 rounded-xl border border-border/30 hover:border-accent/30 hover:bg-accent/5 hover:text-primary transition-all duration-300"
                      >
                        {subject}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Info Alert */}
              <div className="flex items-start gap-3 bg-accent/5 border border-accent/20 rounded-xl p-4 mt-8">
                <AlertCircle className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                <p className="text-sm text-text-secondary leading-relaxed">
                  {bacalaureatInfo.description}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}