import type { Metadata } from "next";
import HeroSection from "@/components/Academic/HeroSection";
import ProgramsGrid from "@/components/Academic/ProgramsGrid";
import Schedule from "@/components/Academic/Schedule";
import TeachersGrid from "@/components/Academic/TeachersGrid";
import StudentResources from "@/components/Academic/StudentResources";

export const metadata: Metadata = {
  title: "Academic - Liceul Teoretic Anghel Saligny",
  description:
    "Descoperă programele educaționale, orarul, corpul profesoral și resursele pentru elevi ale Liceului Teoretic Anghel Saligny.",
};

export default function AcademicPage() {
  return (
    <main>
      <HeroSection />
      <ProgramsGrid />
      <Schedule />
      <TeachersGrid />
      <StudentResources />
    </main>
  );
}