import HeroSection from "@/components/Home/HeroSection";
import QuickAccessCards from "@/components/Home/QuickAccessCards";
import AboutPreview from "@/components/Home/AboutPreview";
import LatestNews from "@/components/Home/LatestNews";
import ProgramsSection from "@/components/Home/ProgramsSection";
import ErasmusShowcase from "@/components/Home/ErasmusShowcase";
import GalleryPreview from "@/components/Home/GalleryPreview";
import TestimonialsSection from "@/components/Home/TestimonialsSection";
import ContactPreview from "@/components/Home/ContactPreview";

export default function HomePage() {
  return (
    <main>
      <HeroSection />
      <QuickAccessCards />
      <AboutPreview />
      <LatestNews />
      <ProgramsSection />
      <ErasmusShowcase />
      <GalleryPreview />
      <TestimonialsSection />
      <ContactPreview />
    </main>
  );
}