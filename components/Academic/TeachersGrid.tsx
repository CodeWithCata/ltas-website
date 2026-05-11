"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Mail, Search } from "lucide-react";
import { cn } from "@/lib/utils";
import SectionTitle from "@/components/ui/SectionTitle";
import FadeUp from "@/components/animations/FadeUp";
import { teachers, type Teacher } from "@/lib/data/academic/teachers";

export default function TeachersGrid() {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredTeachers = teachers.filter(
    (teacher: Teacher) =>
      teacher.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      teacher.subjects.some((s: string) => s.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <section id="teachers" className="py-20 md:py-28 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          title="Corpul profesoral"
          subtitle="Profesori dedicați, pasionați de materiile lor și implicați în formarea fiecărui elev"
          alignment="center"
          accent="gold"
          className="mb-12"
        />

        {/* Search */}
        <FadeUp>
          <div className="max-w-md mx-auto mb-12">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-text-secondary" />
              <input
                type="text"
                placeholder="Caută după nume sau materie..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 bg-white border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/30 transition-all"
                aria-label="Caută profesori"
              />
            </div>
          </div>
        </FadeUp>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {filteredTeachers.map((teacher: typeof filteredTeachers[number], index: number) => (
            <FadeUp key={teacher.id} delay={index * 0.08}>
              <div className="bg-white rounded-2xl border border-border overflow-hidden shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 group">
                {/* Image */}
                <div className="relative aspect-square overflow-hidden bg-gray-100">
                  <Image
                    src={teacher.image}
                    alt={teacher.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                </div>

                {/* Content */}
                <div className="p-5">
                  <h3 className="text-lg font-bold text-text-primary mb-1">
                    {teacher.name}
                  </h3>
                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {teacher.subjects.map((subject: string) => (
                      <span
                        key={subject}
                        className="text-xs font-medium text-primary bg-primary/10 px-2 py-0.5 rounded-full"
                      >
                        {subject}
                      </span>
                    ))}
                  </div>
                  <p className="text-text-secondary text-sm leading-relaxed mb-4 line-clamp-2">
                    {teacher.bio}
                  </p>
                  <div className="flex items-center justify-between text-xs text-text-secondary pt-4 border-t border-border">
                    <span>{teacher.experience} experiență</span>
                    <a
                      href={`mailto:${teacher.email}`}
                      className="flex items-center gap-1 hover:text-primary transition-colors"
                    >
                      <Mail className="w-3.5 h-3.5" />
                      <span>Contact</span>
                    </a>
                  </div>
                </div>
              </div>
            </FadeUp>
          ))}
        </div>

        {/* No Results */}
        {filteredTeachers.length === 0 && (
          <div className="text-center py-12">
            <p className="text-text-secondary text-lg">
              Nu am găsit profesori care să corespundă căutării.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}