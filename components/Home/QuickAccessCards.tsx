"use client";

import React from "react";
import Link from "next/link";
import {
  GraduationCap,
  CalendarDays,
  Megaphone,
  ClipboardCheck,
  ArrowRight,
} from "lucide-react";
import { quickAccessItems } from "@/lib/data/home/quick-access";
import { cn } from "@/lib/utils";
import FadeUp from "@/components/animations/FadeUp";

const iconMap = {
  GraduationCap,
  CalendarDays,
  Megaphone,
  ClipboardCheck,
} as const;

const colorMap = {
  primary: {
    bg: "bg-primary/5",
    iconBg: "bg-primary/10",
    iconColor: "text-primary",
    hoverBg: "hover:bg-primary/10",
    border: "border-primary/10 hover:border-primary/30",
    arrow: "text-primary",
  },
  blue: {
    bg: "bg-blue-50",
    iconBg: "bg-blue-100",
    iconColor: "text-blue-600",
    hoverBg: "hover:bg-blue-100",
    border: "border-blue-100 hover:border-blue-300",
    arrow: "text-blue-600",
  },
  amber: {
    bg: "bg-amber-50",
    iconBg: "bg-amber-100",
    iconColor: "text-amber-600",
    hoverBg: "hover:bg-amber-100",
    border: "border-amber-100 hover:border-amber-300",
    arrow: "text-amber-600",
  },
  emerald: {
    bg: "bg-emerald-50",
    iconBg: "bg-emerald-100",
    iconColor: "text-emerald-600",
    hoverBg: "hover:bg-emerald-100",
    border: "border-emerald-100 hover:border-emerald-300",
    arrow: "text-emerald-600",
  },
};

export default function QuickAccessCards() {
  return (
    <section className="relative -mt-16 z-30 pb-16 md:pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {quickAccessItems.map((item: typeof quickAccessItems[number], index: number) => {
            const Icon = iconMap[item.icon as keyof typeof iconMap];
            const colors = colorMap[item.color as keyof typeof colorMap];

            return (
              <FadeUp key={item.id} delay={index * 0.1} y={30}>
                <Link
                  href={item.href}
                  className={cn(
                    "group block p-6 rounded-2xl border bg-white shadow-sm transition-all duration-300",
                    colors.border,
                    colors.hoverBg,
                    "hover:shadow-lg hover:-translate-y-1"
                  )}
                >
                  <div
                    className={cn(
                      "w-12 h-12 rounded-xl flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-110",
                      colors.iconBg
                    )}
                  >
                    <Icon className={cn("w-6 h-6", colors.iconColor)} />
                  </div>
                  <h3 className="text-lg font-semibold text-text-primary mb-2 group-hover:text-primary transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-sm text-text-secondary leading-relaxed mb-4">
                    {item.description}
                  </p>
                  <span
                    className={cn(
                      "inline-flex items-center gap-1 text-sm font-medium transition-transform duration-300 group-hover:translate-x-1",
                      colors.arrow
                    )}
                  >
                    <span>Accesează</span>
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </Link>
              </FadeUp>
            );
          })}
        </div>
      </div>
    </section>
  );
}