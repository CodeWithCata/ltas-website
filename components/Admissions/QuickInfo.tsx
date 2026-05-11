"use client";

import React from "react";
import { CalendarDays, Users, GraduationCap, ClipboardCheck, LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import FadeUp from "@/components/animations/FadeUp";
import { admissionQuickInfo } from "@/lib/data/admissions/quick-info";

interface InfoCard {
  id: string;
  icon: LucideIcon;
  label: string;
  value: string;
  color: keyof typeof colorVariants;
}

const colorVariants = {
  primary: { 
    iconBg: "bg-primary/10", 
    iconColor: "text-primary", 
    borderHover: "group-hover:border-primary/30",
    accent: "bg-primary"
  },
  blue: { 
    iconBg: "bg-blue-500/10", 
    iconColor: "text-blue-600", 
    borderHover: "group-hover:border-blue-500/30",
    accent: "bg-blue-500"
  },
  amber: { 
    iconBg: "bg-amber-500/10", 
    iconColor: "text-amber-600", 
    borderHover: "group-hover:border-amber-500/30",
    accent: "bg-amber-500"
  },
  emerald: { 
    iconBg: "bg-emerald-500/10", 
    iconColor: "text-emerald-600", 
    borderHover: "group-hover:border-emerald-500/30",
    accent: "bg-emerald-500"
  },
};

const infoCards: InfoCard[] = [
  {
    id: "period",
    icon: CalendarDays,
    label: "Perioada de înscriere",
    value: admissionQuickInfo.period,
    color: "primary",
  },
  {
    id: "spots",
    icon: Users,
    label: "Locuri disponibile",
    value: `${admissionQuickInfo.availableSpots} locuri`,
    color: "blue",
  },
  {
    id: "requirements",
    icon: ClipboardCheck,
    label: "Cerințe minime",
    value: admissionQuickInfo.requirements[0],
    color: "amber",
  },
  {
    id: "specializations",
    icon: GraduationCap,
    label: "Specializări",
    value: `${admissionQuickInfo.specializations.length} programe`,
    color: "emerald",
  },
];

export default function QuickInfo() {
  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-4 gap-6">
          {infoCards.map((card, index) => {
            const Icon = card.icon;
            const colors = colorVariants[card.color];

            return (
              <FadeUp key={card.id} delay={index * 0.1} y={20}>
                <div 
                  className={cn(
                    "group relative overflow-hidden rounded-2xl border border-slate-100 bg-white p-6 transition-all duration-300 ease-out",
                    "hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-200/50",
                    colors.borderHover
                  )}
                >
                  {/* Subtle Accent Line on Hover */}
                  <div className={cn(
                    "absolute top-0 left-0 h-1 w-0 transition-all duration-300 group-hover:w-full",
                    colors.accent
                  )} />

                  <div className={cn(
                    "w-12 h-12 rounded-2xl flex items-center justify-center mb-5 transition-colors duration-300",
                    colors.iconBg
                  )}>
                    <Icon className={cn("w-6 h-6", colors.iconColor)} />
                  </div>

                  <div className="space-y-1.5">
                    <p className="text-sm font-medium text-slate-500 uppercase tracking-wide">
                      {card.label}
                    </p>
                    <p className="text-lg font-bold text-slate-900 line-clamp-1">
                      {card.value}
                    </p>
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