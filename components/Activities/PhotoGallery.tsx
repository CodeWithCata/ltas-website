"use client";

import React, { useState } from "react";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import SectionTitle from "@/components/ui/SectionTitle";
import FadeUp from "@/components/animations/FadeUp";
import { photoAlbums } from "@/lib/data/activities/photos";

export default function PhotoGallery() {
  const [activeAlbum, setActiveAlbum] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  const currentAlbum = photoAlbums[activeAlbum];

  const openLightbox = (index: number) => {
    setActiveImageIndex(index);
    setLightboxOpen(true);
    document.body.style.overflow = "hidden";
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
    document.body.style.overflow = "";
  };

  const navigateLightbox = (direction: "prev" | "next") => {
    setActiveImageIndex((prev) => {
      if (direction === "prev") {
        return prev > 0 ? prev - 1 : currentAlbum.images.length - 1;
      }
      return prev < currentAlbum.images.length - 1 ? prev + 1 : 0;
    });
  };

  return (
    <section id="gallery" className="py-20 md:py-28 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          title="Galerie foto"
          subtitle="Momente memorabile din viața școlii — evenimente, competiții și activități"
          alignment="center"
          accent="gold"
          className="mb-12"
        />

        {/* Album Selector */}
        <FadeUp>
          <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
            {photoAlbums.map((album: typeof photoAlbums[number], index: number) => (
              <button
                key={album.id}
                onClick={() => setActiveAlbum(index)}
                className={cn(
                  "px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-300",
                  index === activeAlbum
                    ? "bg-primary text-white shadow-md shadow-primary/20"
                    : "bg-white text-text-secondary hover:bg-gray-100 border border-border"
                )}
              >
                {album.title}
              </button>
            ))}
          </div>
        </FadeUp>

        {/* Album Info */}
        <FadeUp key={`info-${activeAlbum}`} delay={0.1}>
          <div className="text-center mb-10">
            <h3 className="text-xl font-bold text-text-primary mb-2">
              {currentAlbum.title}
            </h3>
            <p className="text-text-secondary">
              {currentAlbum.description}
            </p>
            <p className="text-sm text-text-secondary mt-1">
              {new Date(currentAlbum.date).toLocaleDateString("ro-RO", { day: "numeric", month: "long", year: "numeric" })}
            </p>
          </div>
        </FadeUp>

        {/* Masonry Grid */}
        <div className="columns-2 md:columns-3 gap-4 md:gap-6">
          {currentAlbum.images.map((image: typeof currentAlbum.images[number], index: number) => (
            <FadeUp key={image.id} delay={index * 0.05}>
              <button
                onClick={() => openLightbox(index)}
                className="block w-full break-inside-avoid mb-4 md:mb-6 group cursor-zoom-in"
              >
                <div className="relative overflow-hidden rounded-2xl shadow-sm">
                  <Image
                    src={image.src}
                    alt={image.alt}
                    width={image.width}
                    height={image.height}
                    className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
                </div>
              </button>
            </FadeUp>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightboxOpen && (
        <div className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center">
          <button
            onClick={closeLightbox}
            className="absolute top-6 right-6 text-white/70 hover:text-white transition-colors z-10"
            aria-label="Închide"
          >
            <X className="w-8 h-8" />
          </button>

          <button
            onClick={() => navigateLightbox("prev")}
            className="absolute left-4 sm:left-8 text-white/70 hover:text-white transition-colors z-10"
            aria-label="Imaginea precedentă"
          >
            <ChevronLeft className="w-10 h-10" />
          </button>

          <div className="relative w-full max-w-5xl max-h-[85vh] mx-4">
            <Image
              src={currentAlbum.images[activeImageIndex].src}
              alt={currentAlbum.images[activeImageIndex].alt}
              width={currentAlbum.images[activeImageIndex].width}
              height={currentAlbum.images[activeImageIndex].height}
              className="w-full h-auto max-h-[85vh] object-contain rounded-2xl"
              sizes="100vw"
            />
          </div>

          <button
            onClick={() => navigateLightbox("next")}
            className="absolute right-4 sm:right-8 text-white/70 hover:text-white transition-colors z-10"
            aria-label="Imaginea următoare"
          >
            <ChevronRight className="w-10 h-10" />
          </button>

          {/* Counter */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white/60 text-sm">
            {activeImageIndex + 1} / {currentAlbum.images.length}
          </div>
        </div>
      )}
    </section>
  );
}