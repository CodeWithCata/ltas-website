import React from "react";
import Image from "next/image";
import { ArrowRight, Users, Award, Star } from "lucide-react";
import { cn } from "@/lib/utils";
import SectionTitle from "@/components/ui/SectionTitle";
import FadeUp from "@/components/animations/FadeUp";
import { studentProjects, type StudentProject } from "@/lib/data/activities/projects";

const categoryColors: Record<string, { bg: string; text: string; border: string }> = {
  "Știință": { bg: "bg-emerald-50", text: "text-emerald-700", border: "border-emerald-200" },
  "Tehnologie": { bg: "bg-blue-50", text: "text-blue-700", border: "border-blue-200" },
  "Artă": { bg: "bg-purple-50", text: "text-purple-700", border: "border-purple-200" },
  "Social": { bg: "bg-amber-50", text: "text-amber-700", border: "border-amber-200" },
  "Mediu": { bg: "bg-primary/5", text: "text-primary", border: "border-primary/20" },
};

export default function Projects() {
  const featuredProjects = studentProjects.filter((p: StudentProject) => p.featured);
  const regularProjects = studentProjects.filter((p: StudentProject) => !p.featured);

  return (
    <section id="projects" className="py-20 md:py-28 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          title="Proiectele elevilor"
          subtitle="Inovație, creativitate și pasiune — proiecte realizate de elevii noștri sub îndrumarea profesorilor"
          alignment="center"
          accent="gold"
          className="mb-16"
        />

        {/* Featured Projects */}
        {featuredProjects.length > 0 && (
          <div className="grid md:grid-cols-2 gap-6 md:gap-8 mb-12">
            {featuredProjects.map((project: typeof featuredProjects[number], index: number) => {
              const colors = categoryColors[project.category];

              return (
                <FadeUp key={project.id} delay={index * 0.1}>
                  <div className="bg-white rounded-2xl border-2 border-primary/20 shadow-md overflow-hidden group h-full flex flex-col">
                    <div className="relative aspect-[16/10] overflow-hidden">
                      <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                        sizes="(max-width: 768px) 100vw, 50vw"
                      />
                      <div className="absolute top-4 left-4 flex gap-2">
                        <span className={cn("text-xs font-semibold px-3 py-1 rounded-full", colors.bg, colors.text, colors.border)}>
                          {project.category}
                        </span>
                        <span className="text-xs font-semibold bg-accent/90 text-primary px-3 py-1 rounded-full flex items-center gap-1">
                          <Star className="w-3 h-3 fill-current" />
                          Recomandat
                        </span>
                      </div>
                    </div>

                    <div className="p-6 sm:p-8 flex-1 flex flex-col">
                      <h3 className="text-2xl font-bold text-text-primary mb-3 group-hover:text-primary transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-text-secondary leading-relaxed mb-5 flex-1">
                        {project.description}
                      </p>

                      <div className="flex items-center gap-3 text-sm text-text-secondary mb-4">
                        <Users className="w-4 h-4" />
                        <span>{project.students.length} elevi • {project.teacher}</span>
                      </div>

                      {project.achievements && project.achievements.length > 0 && (
                        <div className="pt-5 border-t border-border">
                          <div className="flex items-center gap-2 text-sm font-semibold text-primary mb-3">
                            <Award className="w-4 h-4" />
                            Realizări
                          </div>
                          <ul className="space-y-2">
                            {project.achievements.map((achievement: string) => (
                              <li
                                key={achievement}
                                className="flex items-start gap-2 text-sm text-text-secondary"
                              >
                                <ArrowRight className="w-3.5 h-3.5 text-primary mt-0.5 shrink-0" />
                                {achievement}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  </div>
                </FadeUp>
              );
            })}
          </div>
        )}

        {/* Regular Projects Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {regularProjects.map((project: typeof regularProjects[number], index: number) => {
            const colors = categoryColors[project.category];

            return (
              <FadeUp key={project.id} delay={index * 0.08}>
                <div className="bg-white rounded-2xl border border-border shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 overflow-hidden group h-full flex flex-col">
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                    <div className="absolute top-4 left-4">
                      <span className={cn("text-xs font-semibold px-3 py-1 rounded-full", colors.bg, colors.text, colors.border)}>
                        {project.category}
                      </span>
                    </div>
                  </div>

                  <div className="p-5 flex-1 flex flex-col">
                    <h3 className="text-lg font-bold text-text-primary mb-2 group-hover:text-primary transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-text-secondary text-sm leading-relaxed mb-4 flex-1 line-clamp-3">
                      {project.description}
                    </p>
                    <div className="flex items-center gap-2 text-xs text-text-secondary pt-4 border-t border-border">
                      <Users className="w-3.5 h-3.5" />
                      <span>{project.students[0]} + {project.students.length - 1} elevi</span>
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