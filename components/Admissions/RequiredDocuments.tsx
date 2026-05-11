"use client";

import React, { useState, useRef } from "react";
import { FileCheck, FileX, AlertCircle, ChevronDown, GripVertical, Download } from "lucide-react";
import { cn } from "@/lib/utils";
import SectionTitle from "@/components/ui/SectionTitle";
import FadeUp from "@/components/animations/FadeUp";
import { requiredDocuments, type RequiredDocument } from "@/lib/data/admissions/documents";

export default function RequiredDocuments() {
  const [documents, setDocuments] = useState([...requiredDocuments]);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [dragIndex, setDragIndex] = useState<number | null>(null);
  const dragOverIndex = useRef<number | null>(null);

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  const handleDragStart = (index: number) => {
    setDragIndex(index);
  };

  const handleDragOver = (e: React.DragEvent, index: number) => {
    e.preventDefault();
    dragOverIndex.current = index;
  };

  const handleDrop = () => {
    if (dragIndex === null || dragOverIndex.current === null || dragIndex === dragOverIndex.current) {
      setDragIndex(null);
      return;
    }

    const newDocs = [...documents];
    const [moved] = newDocs.splice(dragIndex, 1);
    newDocs.splice(dragOverIndex.current, 0, moved);
    setDocuments(newDocs);
    setDragIndex(null);
  };

  const handleDragEnd = () => {
    setDragIndex(null);
    dragOverIndex.current = null;
  };

  return (
    <section className="py-20 md:py-28 bg-background relative overflow-hidden">
      {/* Subtle paper fiber texture */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `
            repeating-linear-gradient(
              0deg,
              transparent,
              transparent 2px,
              rgba(153,27,27,0.1) 2px,
              rgba(153,27,27,0.1) 2.5px
            )
          `,
          backgroundSize: "100% 4px",
        }}
      />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          title="Documente necesare"
          subtitle="Lista completă a documentelor pentru dosarul de înscriere"
          alignment="center"
          accent="gold"
          className="mb-12"
        />

        {/* Info Alert */}
        <FadeUp>
          <div className="flex items-start gap-3 bg-accent/5 border border-accent/20 rounded-2xl p-5 mb-8">
            <AlertCircle className="w-5 h-5 text-accent shrink-0 mt-0.5" />
            <p className="text-sm text-text-secondary">
              Toate documentele trebuie depuse în original sau copie legalizată, 
              în funcție de specificații. Dosarele incomplete nu vor fi procesate.
            </p>
          </div>
        </FadeUp>

        {/* Documents Accordion */}
        <div className="space-y-3">
          {documents.map((doc: RequiredDocument, index: number) => {
            const isExpanded = expandedId === doc.id;
            const isDragging = dragIndex === index;

            return (
              <FadeUp key={doc.id} delay={index * 0.08}>
                <div
                  className={cn(
                    "bg-white rounded-2xl border shadow-sm transition-all duration-300",
                    isDragging
                      ? "border-accent/50 shadow-lg scale-[1.02] rotate-[0.5deg] z-50 opacity-90"
                      : "border-border hover:shadow-md hover:border-border/80"
                  )}
                  draggable
                  onDragStart={() => handleDragStart(index)}
                  onDragOver={(e) => handleDragOver(e, index)}
                  onDrop={handleDrop}
                  onDragEnd={handleDragEnd}
                >
                  {/* Paper texture overlay */}
                  <div
                    className="absolute inset-0 rounded-2xl opacity-[0.015] pointer-events-none"
                    style={{
                      backgroundImage: `
                        repeating-linear-gradient(
                          0deg,
                          transparent,
                          transparent 3px,
                          rgba(0,0,0,0.05) 3px,
                          rgba(0,0,0,0.05) 3.5px
                        )
                      `,
                    }}
                  />

                  <div className="relative p-5 sm:p-6">
                    <div className="flex items-start gap-4">
                      {/* Drag handle */}
                      <button
                        className="mt-1 cursor-grab active:cursor-grabbing text-text-secondary/30 hover:text-text-secondary/60 transition-colors shrink-0"
                        aria-label="Trage pentru reordonare"
                      >
                        <GripVertical className="w-4 h-4" />
                      </button>

                      {/* Icon */}
                      <div className={cn(
                        "w-10 h-10 rounded-xl flex items-center justify-center shrink-0",
                        doc.required ? "bg-primary/10" : "bg-gray-100"
                      )}>
                        {doc.required ? (
                          <FileCheck className="w-5 h-5 text-primary" />
                        ) : (
                          <FileX className="w-5 h-5 text-text-secondary/40" />
                        )}
                      </div>

                      {/* Content */}
                      <div className="flex-1 min-w-0">
                        <button
                          onClick={() => toggleExpand(doc.id)}
                          className="w-full text-left flex items-center justify-between gap-3"
                        >
                          <div className="flex items-center gap-3 flex-wrap">
                            <h3 className="font-semibold text-text-primary">
                              {doc.name}
                            </h3>
                            <span className={cn(
                              "text-xs font-medium px-2.5 py-0.5 rounded-full",
                              doc.required
                                ? "bg-primary/10 text-primary"
                                : "bg-gray-100 text-text-secondary"
                            )}>
                              {doc.required ? "Obligatoriu" : "Opțional"}
                            </span>
                          </div>
                          <ChevronDown
                            className={cn(
                              "w-5 h-5 text-text-secondary shrink-0 transition-transform duration-300",
                              isExpanded && "rotate-180"
                            )}
                          />
                        </button>

                        {/* Expanded content */}
                        <div
                          className={cn(
                            "grid transition-all duration-300",
                            isExpanded ? "grid-rows-[1fr] opacity-100 mt-3" : "grid-rows-[0fr] opacity-0"
                          )}
                        >
                          <div className="overflow-hidden">
                            <p className="text-text-secondary text-sm leading-relaxed mb-3">
                              {doc.description}
                            </p>
                            <div className="flex items-center gap-3 flex-wrap">
                              <span className="inline-flex items-center gap-1.5 text-xs text-text-secondary bg-gray-100 px-3 py-1.5 rounded-lg">
                                <FileCheck className="w-3 h-3" />
                                Format: {doc.format}
                              </span>
                              <a
                                href={`/documents/${doc.id}.pdf`}
                                download
                                className="inline-flex items-center gap-1.5 text-xs font-medium text-primary bg-primary/10 hover:bg-primary/20 px-3 py-1.5 rounded-lg transition-all duration-300 hover:shadow-sm"
                              >
                                <Download className="w-3 h-3" />
                                Descarcă model
                              </a>
                            </div>
                          </div>
                        </div>
                      </div>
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