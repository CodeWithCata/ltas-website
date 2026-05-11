"use client";

import React, { useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cn } from "@/lib/utils";
import SectionTitle from "@/components/ui/SectionTitle";
import FadeUp from "@/components/animations/FadeUp";
import Button from "@/components/ui/Button";
import { galleryImages } from "@/lib/data/home/gallery";

gsap.registerPlugin(ScrollTrigger);

export default function GalleryPreview() {
  const imageRefs = useRef<(HTMLDivElement | null)[]>([]);
  const innerImageRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    // Staggered card parallax
    imageRefs.current.forEach((card, index) => {
      if (!card) return;

      const speed = 0.04 + index * 0.025; // 0.04 to 0.14

      gsap.to(card, {
        y: -30 * speed,
        ease: "none",
        scrollTrigger: {
          trigger: card,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });
    });

    // Image parallax inside cards
    innerImageRefs.current.forEach((inner, index) => {
      if (!inner) return;

      const speed = 3 + index * 0.6; // 0.12 to 0.22

      gsap.to(inner, {
        y: -20 * speed,
        ease: "none",
        scrollTrigger: {
          trigger: inner,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });
    });

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  const setImageRef = (index: number) => (el: HTMLDivElement | null) => {
    imageRefs.current[index] = el;
  };

  const setInnerImageRef = (index: number) => (el: HTMLDivElement | null) => {
    innerImageRefs.current[index] = el;
  };

  return (
    <section className="py-20 md:py-28 bg-background relative overflow-hidden">
      {/* Gold ring decoration */}
      <div className="absolute -top-20 -right-20 w-[300px] h-[300px] rounded-full border border-accent/[0.04] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <FadeUp>
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-12 md:mb-16">
            <SectionTitle
              title="Galerie foto"
              subtitle="Imagini din viața liceului — laboratoare moderne, săli de clasă, evenimente și activități extracurriculare"
              alignment="left"
              accent="gold"
            />
            <Button
              href="/activities#gallery"
              variant="secondary"
              size="md"
              icon={<ArrowRight className="w-4 h-4" />}
              iconPosition="right"
            >
              Galerie completă
            </Button>
          </div>
        </FadeUp>

           {/* Masonry Grid with Parallax */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 md:gap-6">
          {galleryImages.map((image, index) => (
            <div
              key={image.id}
              ref={setImageRef(index)}
              className="break-inside-avoid mb-4 md:mb-6"
            >
              <Link
                href="/activities#gallery"
                className="group block relative overflow-hidden rounded-2xl shadow-sm hover:shadow-lg transition-shadow duration-500"
              >
                {/* Inner image wrapper for parallax */}
                <div
                  ref={setInnerImageRef(index)}
                  className="relative"
                  style={{ height: "auto" }}
                >
                  <Image
                    src={image.src}
                    alt={image.alt}
                    width={image.width}
                    height={image.height}
                    className={cn(
                      "w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105",
                      "scale-110"
                    )}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                </div>

                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-500 flex items-center justify-center">
                  <span className="text-white font-medium opacity-0 group-hover:opacity-100 transition-all duration-400 translate-y-2 group-hover:translate-y-0 text-sm bg-black/50 backdrop-blur-sm px-4 py-2 rounded-full">
                    Vezi imaginea
                  </span>
                </div>

                {/* Bottom gradient on hover */}
                <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}