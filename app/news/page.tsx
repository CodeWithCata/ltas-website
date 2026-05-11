import type { Metadata } from "next";
import HeroSection from "@/components/News/HeroSection";
import FeaturedNews from "@/components/News/FeaturedNews";
import SearchBar from "@/components/News/SearchBar";
import Categories from "@/components/News/Categories";
import NewsGrid from "@/components/News/NewsGrid";

export const metadata: Metadata = {
  title: "Știri - Liceul Teoretic Anghel Saligny",
  description:
    "Ultimele știri și evenimente de la Liceul Teoretic Anghel Saligny din Cernavodă. Performanțe, proiecte și activități.",
};

export default function NewsPage() {
  return (
    <main>
      <HeroSection />
      <FeaturedNews />
      <section className="py-16 md:py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-4 gap-10">
            {/* Sidebar */}
            <aside className="lg:col-span-1 space-y-8">
              <SearchBar />
              <Categories />
            </aside>
            {/* Main Grid */}
            <div className="lg:col-span-3">
              <NewsGrid />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}