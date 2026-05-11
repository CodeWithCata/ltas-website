import type { Metadata } from "next";
import HeroSection from "@/components/About/HeroSection";
import HistoryTimeline from "@/components/About/HistoryTimeline";
import MissionVision from "@/components/About/MissionVision";
import Values from "@/components/About/Values";
// import LeadershipCards from "@/components/About/LeadershipCards";
import FacilitiesGallery from "@/components/About/FacilitiesGallery";

export const metadata: Metadata = {
  title: "Despre noi - Liceul Teoretic Anghel Saligny",
  description:
    "Descoperă povestea Liceului Teoretic Anghel Saligny din Cernavodă: istoric, misiune, valori și echipa de conducere.",
};

export default function AboutPage() {
  return (
    <main>
      <HeroSection />
      <HistoryTimeline />
      <MissionVision />
      <Values />
      {/* <LeadershipCards /> */}
      <FacilitiesGallery />
    </main>
  );
}