import React from "react";
import { FileText, ExternalLink, Video, FileDown } from "lucide-react";
import { cn } from "@/lib/utils";
import SectionTitle from "@/components/ui/SectionTitle";
import FadeUp from "@/components/animations/FadeUp";
import { studentResources, type Resource } from "@/lib/data/academic/resources";

const typeIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  PDF: FileText,
  Link: ExternalLink,
  Video: Video,
  Document: FileDown,
};

const typeColors: Record<string, { bg: string; text: string; border: string }> = {
  PDF: { bg: "bg-red-50", text: "text-red-600", border: "border-red-200" },
  Link: { bg: "bg-blue-50", text: "text-blue-600", border: "border-blue-200" },
  Video: { bg: "bg-purple-50", text: "text-purple-600", border: "border-purple-200" },
  Document: { bg: "bg-emerald-50", text: "text-emerald-600", border: "border-emerald-200" },
};

export default function StudentResources() {
  return (
    <section id="resources" className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          title="Resurse pentru elevi"
          subtitle="Materiale didactice, ghiduri și instrumente digitale pentru a sprijini procesul de învățare"
          alignment="center"
          accent="gold"
          className="mb-16"
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-2 gap-6 md:gap-8 max-w-4xl mx-auto">
          {studentResources.map((resource: typeof studentResources[number], index: number) => {
            const Icon = typeIcons[resource.type];
            const colors = typeColors[resource.type];

            return (
              <FadeUp key={resource.id} delay={index * 0.1}>
                <a
                  href={resource.url}
                  target={resource.type === "Link" ? "_blank" : undefined}
                  rel={resource.type === "Link" ? "noopener noreferrer" : undefined}
                  className="group block bg-background rounded-2xl border border-border p-6 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300"
                >
                  <div className="flex items-start gap-4">
                    {/* Icon */}
                    <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center shrink-0", colors.bg)}>
                      {Icon && <Icon className={cn("w-6 h-6", colors.text)} />}
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-2">
                        <span className={cn("text-xs font-medium px-2.5 py-1 rounded-full border", colors.border, colors.text)}>
                          {resource.type}
                        </span>
                        <span className="text-xs text-text-secondary">{resource.category}</span>
                      </div>
                      <h3 className="text-lg font-semibold text-text-primary mb-2 group-hover:text-primary transition-colors">
                        {resource.title}
                      </h3>
                      <p className="text-text-secondary text-sm leading-relaxed">
                        {resource.description}
                      </p>
                      {resource.size && (
                        <p className="text-xs text-text-secondary mt-3">
                          Dimensiune: {resource.size}
                        </p>
                      )}
                    </div>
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