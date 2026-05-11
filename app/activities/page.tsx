import type { Metadata } from "next";
import HeroSection from "@/components/Activities/HeroSection";
import Erasmus from "@/components/Activities/Erasmus";
import Events from "@/components/Activities/Events";
import Projects from "@/components/Activities/Projects";
import PhotoGallery from "@/components/Activities/PhotoGallery";
import VideoGallery from "@/components/Activities/VideoGallery";

export const metadata: Metadata = {
  title: "Activități - Liceul Teoretic Anghel Saligny",
  description:
    "Descoperă proiectele Erasmus+, evenimentele, proiectele elevilor și galeria multimedia a Liceului Teoretic Anghel Saligny.",
};

export default function ActivitiesPage() {
  return (
    <main>
      <HeroSection />
      <Erasmus />
      <Projects />
      <Events />
      <PhotoGallery />
      <VideoGallery />
    </main>
  );
}