"use client";

import React, { useState } from "react";
import {
  Binary,
  Microscope,
  BookOpen,
  Users,
  Globe,
  ArrowRight,
  Check,
  BarChart3,
  GraduationCap,
} from "lucide-react";
import { cn } from "@/lib/utils";
import SectionTitle from "@/components/ui/SectionTitle";
import FadeUp from "@/components/animations/FadeUp";
import { specializations, type Specialization } from "@/lib/data/academic/specializations";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  "mate-info": Binary,
  "stiinte-naturii": Microscope,
  filologie: BookOpen,
  "stiinte-sociale": Users,
  "bilingv-engleza": Globe,
};

const colorMap: Record<string, { bg: string; iconBg: string; iconColor: string; border: string; badge: string }> = {
  "mate-info": {
    bg: "bg-primary/5",
    iconBg: "bg-primary/10",
    iconColor: "text-primary",
    border: "border-primary/20",
    badge: "bg-primary text-white",
  },
  "stiinte-naturii": {
    bg: "bg-emerald-50",
    iconBg: "bg-emerald-100",
    iconColor: "text-emerald-600",
    border: "border-emerald-200",
    badge: "bg-emerald-600 text-white",
  },
  filologie: {
    bg: "bg-purple-50",
    iconBg: "bg-purple-100",
    iconColor: "text-purple-600",
    border: "border-purple-200",
    badge: "bg-purple-600 text-white",
  },
  "stiinte-sociale": {
    bg: "bg-amber-50",
    iconBg: "bg-amber-100",
    iconColor: "text-amber-600",
    border: "border-amber-200",
    badge: "bg-amber-600 text-white",
  },
  "bilingv-engleza": {
    bg: "bg-blue-50",
    iconBg: "bg-blue-100",
    iconColor: "text-blue-600",
    border: "border-blue-200",
    badge: "bg-blue-600 text-white",
  },
};

export default function ProgramsGrid() {
  

  return (
    <section id="programs" className="py-20 md:py-28 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          title="Specializări"
          subtitle="Oferim cinci programe de studiu adaptate intereselor și aspirațiilor fiecărui elev"
          alignment="center"
          accent="gold"
          className="mb-12"
        />

    

        {/* Programs */}
        <div className="grid lg:grid-cols-2 gap-6 md:gap-8">
          {specializations.map((program: typeof specializations[number], index: number) => {
            const Icon = iconMap[program.id];
            const colors = colorMap[program.id];

            return (
              <FadeUp key={program.id} delay={index * 0.1}>
                <div
                  id={program.id}
                  className={cn(
                    "bg-white rounded-2xl border p-6 sm:p-8 shadow-sm hover:shadow-lg transition-all duration-300 group scroll-mt-24",
                    colors.border
                  )}
                >
                  {/* Header */}
                  <div className="flex items-start justify-between mb-6">
                    <div className={cn("w-14 h-14 rounded-xl flex items-center justify-center", colors.iconBg)}>
                      {Icon && <Icon className={cn("w-7 h-7", colors.iconColor)} />}
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={cn("text-xs font-semibold px-3 py-1 rounded-full", colors.badge)}>
                        {program.profile}
                      </span>
                      <span className="text-xs text-text-secondary bg-gray-100 px-3 py-1 rounded-full">
                        {program.duration}
                      </span>
                    </div>
                  </div>

                  {/* Title & Description */}
                  <h3 className="text-xl font-bold text-text-primary mb-3 group-hover:text-primary transition-colors">
                    {program.title}
                  </h3>
                  <p className="text-text-secondary text-sm leading-relaxed mb-6">
                    {program.description}
                  </p>

                  {/* Subjects */}
                  <div className="mb-6">
                    <h4 className="text-sm font-semibold text-text-primary mb-3">Materii principale:</h4>
                    <div className="flex flex-wrap gap-2">
                      {program.subjects.core.map((subject: string) => (
                        <span
                          key={subject}
                          className="text-xs font-medium text-text-secondary bg-gray-100 px-2.5 py-1 rounded-lg"
                        >
                          {subject}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Optional Subjects */}
                  <div className="mb-6">
                    <h4 className="text-sm font-semibold text-text-primary mb-3">Opționale disponibile:</h4>
                    <div className="flex flex-wrap gap-2">
                      {program.subjects.optional.map((subject: string) => (
                        <span
                          key={subject}
                          className="text-xs font-medium text-accent bg-accent/10 px-2.5 py-1 rounded-lg"
                        >
                          {subject}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Career Paths */}
                  <div className="mb-6">
                    <h4 className="text-sm font-semibold text-text-primary mb-3">Cariere posibile:</h4>
                    <ul className="space-y-1.5">
                      {program.careerPaths.map((path: string) => (
                        <li key={path} className="flex items-start gap-2 text-sm text-text-secondary">
                          <ArrowRight className="w-3.5 h-3.5 text-primary mt-0.5 shrink-0" />
                          <span>{path}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Stats */}
                  <div className="grid grid-cols-2 gap-4 p-4 bg-background rounded-xl border border-border">
                    <div className="text-center">
                      <div className="flex items-center justify-center gap-1">
                        <BarChart3 className="w-4 h-4 text-emerald-500" />
                        <span className="text-lg font-bold text-text-primary">{program.stats.bacPassRate}</span>
                      </div>
                      <p className="text-xs text-text-secondary mt-1">Promovare BAC</p>
                    </div>
                    <div className="text-center">
                      <div className="flex items-center justify-center gap-1">
                        <GraduationCap className="w-4 h-4 text-primary" />
                        <span className="text-lg font-bold text-text-primary">{program.stats.universityAdmission}</span>
                      </div>
                      <p className="text-xs text-text-secondary mt-1">Admitere facultate</p>
                    </div>
                  </div>
                </div>
              </FadeUp>
            );
          })}
        </div>
      </div>
    </section>
  );
}