import type { Metadata } from "next";
import HeroSection from "@/components/Exams/HeroSection";
import Bacalaureat from "@/components/Exams/Bacalaureat";
import NationalEvaluation from "@/components/Exams/NationalEvaluation";
import Olympiads from "@/components/Exams/Olympiads";
import Results from "@/components/Exams/Results";

export const metadata: Metadata = {
  title: "Examene - Liceul Teoretic Anghel Saligny",
  description:
    "Informații despre Bacalaureat, Evaluarea Națională, olimpiade și rezultatele obținute de elevii Liceului Teoretic Anghel Saligny.",
};

export default function ExamsPage() {
  return (
    <main>
      <HeroSection />
      <Bacalaureat />
      <NationalEvaluation />
      <Olympiads />
      <Results />
    </main>
  );
}