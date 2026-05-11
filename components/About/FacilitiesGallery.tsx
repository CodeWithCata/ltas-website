import React from "react";
import Image from "next/image";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import SectionTitle from "@/components/ui/SectionTitle";
import FadeUp from "@/components/animations/FadeUp";
import { schoolFacilities, type Facility } from "@/lib/data/about/facilities";

export default function FacilitiesGallery() {
  return (
    <section id="facilities" className="py-20 md:py-28 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          title="Facilități moderne"
          subtitle="Investim constant în infrastructura liceului pentru a oferi elevilor cele mai bune condiții de studiu"
          alignment="center"
          accent="gold"
          className="mb-16"
        />

        <div className="grid md:grid-cols-2 gap-6 md:gap-8">
          {schoolFacilities.map((facility: typeof schoolFacilities[number], index: number) => (
            <FadeUp key={facility.id} delay={index * 0.1}>
              <div className="bg-white rounded-2xl border border-border overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300 group">
                {/* Image */}
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={facility.image}
                    alt={facility.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>

                {/* Content */}
                <div className="p-6 sm:p-8">
                  <h3 className="text-xl font-bold text-text-primary mb-3">
                    {facility.title}
                  </h3>
                  <p className="text-text-secondary text-sm leading-relaxed mb-5">
                    {facility.description}
                  </p>
                  <ul className="space-y-2">
                    {facility.features.map((feature: string) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2.5 text-sm text-text-secondary"
                      >
                        <Check className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}