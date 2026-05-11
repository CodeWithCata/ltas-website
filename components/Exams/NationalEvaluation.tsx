import React from "react";
import { Calendar, BookOpen, FileText } from "lucide-react";
import SectionTitle from "@/components/ui/SectionTitle";
import FadeUp from "@/components/animations/FadeUp";
import { nationalEvaluationInfo } from "@/lib/data/exams/national-evaluation";

export default function NationalEvaluation() {
  return (
    <section id="evaluare" className="py-20 md:py-28 bg-background">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          title="Evaluarea Națională 2026"
          subtitle="Informații esențiale pentru absolvenții clasei a VIII-a care doresc să se înscrie la liceul nostru"
          alignment="center"
          accent="gold"
          className="mb-16"
        />

        <div className="grid sm:grid-cols-3 gap-6 mb-10">
          {/* Calendar Card */}
          <FadeUp delay={0.1}>
            <div className="bg-white rounded-2xl border border-border p-6 shadow-sm text-center">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <Calendar className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-bold text-text-primary mb-3">Calendar</h3>
              <div className="space-y-3">
                {nationalEvaluationInfo.schedule.map((item: typeof nationalEvaluationInfo.schedule[number], index: number) => (
                  <div key={index} className="text-sm">
                    <p className="text-text-secondary">{item.date}</p>
                    <p className="font-medium text-text-primary">{item.subject}</p>
                  </div>
                ))}
              </div>
            </div>
          </FadeUp>

          {/* Subjects Card */}
          <FadeUp delay={0.15}>
            <div className="bg-white rounded-2xl border border-border p-6 shadow-sm text-center">
              <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center mx-auto mb-4">
                <BookOpen className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="font-bold text-text-primary mb-3">Discipline</h3>
              <div className="space-y-2">
                {nationalEvaluationInfo.subjects.map((subject: string) => (
                  <p key={subject} className="text-sm font-medium text-text-secondary">
                    {subject}
                  </p>
                ))}
              </div>
            </div>
          </FadeUp>

          {/* Info Card */}
          <FadeUp delay={0.2}>
            <div className="bg-white rounded-2xl border border-border p-6 shadow-sm text-center">
              <div className="w-12 h-12 rounded-xl bg-emerald-100 flex items-center justify-center mx-auto mb-4">
                <FileText className="w-6 h-6 text-emerald-600" />
              </div>
              <h3 className="font-bold text-text-primary mb-3">Tip probe</h3>
              <p className="text-sm text-text-secondary">
                Probe scrise, cu durata de 2 ore fiecare. Subiectele sunt unice la nivel național.
              </p>
            </div>
          </FadeUp>
        </div>

        {/* Description */}
        <FadeUp delay={0.25}>
          <div className="bg-white rounded-2xl border border-border p-6 sm:p-8 shadow-sm text-center">
            <p className="text-text-secondary leading-relaxed">
              {nationalEvaluationInfo.description}
            </p>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}