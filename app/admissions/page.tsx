import type { Metadata } from "next";
import HeroSection from "@/components/Admissions/HeroSection";
import QuickInfo from "@/components/Admissions/QuickInfo";
import RequiredDocuments from "@/components/Admissions/RequiredDocuments";
import TimelineSteps from "@/components/Admissions/TimelineSteps";
import EducationalTracks from "@/components/Admissions/EducationalTracks";
import FaqAccordion from "@/components/Admissions/FaqAccordion";

export const metadata: Metadata = {
  title: "Admitere 2025-2026 - Liceul Teoretic Anghel Saligny",
  description:
    "Informații complete pentru admiterea la Liceul Teoretic Anghel Saligny: calendar, documente necesare, specializări și întrebări frecvente.",
};

export default function AdmissionsPage() {
  return (
    <main>
      <HeroSection />
      <QuickInfo />
      <TimelineSteps />
      <EducationalTracks />
      <RequiredDocuments />
      <FaqAccordion />
    </main>
  );
}