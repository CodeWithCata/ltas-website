"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Play, Clock, Filter } from "lucide-react";
import { cn } from "@/lib/utils";
import SectionTitle from "@/components/ui/SectionTitle";
import FadeUp from "@/components/animations/FadeUp";
import { schoolVideos, videoPlaylists, type VideoItem } from "@/lib/data/activities/videos";

const categoryColors: Record<string, string> = {
  Prezentare: "bg-blue-100 text-blue-700",
  Evenimente: "bg-purple-100 text-purple-700",
  Erasmus: "bg-emerald-100 text-emerald-700",
  Tutoriale: "bg-amber-100 text-amber-700",
  Academic: "bg-primary/10 text-primary",
};

export default function VideoGallery() {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [activePlaylist, setActivePlaylist] = useState<string | null>(null);

  const categories = Array.from(new Set(schoolVideos.map((v: VideoItem) => v.category)));

  const filteredVideos = activeCategory
    ? schoolVideos.filter((v: VideoItem) => v.category === activeCategory)
    : schoolVideos;

  return (
    <section id="videos" className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          title="Galerie video"
          subtitle="Imagini în mișcare — prezentări, tutoriale și momente surprinse în timpul activităților școlare"
          alignment="center"
          accent="gold"
          className="mb-12"
        />

        {/* Playlists */}
        <FadeUp>
          <div className="grid sm:grid-cols-3 gap-4 mb-12">
            {videoPlaylists.map((playlist: typeof videoPlaylists[number]) => (
              <button
                key={playlist.id}
                onClick={() => setActivePlaylist(activePlaylist === playlist.id ? null : playlist.id)}
                className={cn(
                  "p-5 rounded-2xl border text-left transition-all duration-300",
                  activePlaylist === playlist.id
                    ? "border-primary/40 bg-primary/5 shadow-sm"
                    : "border-border bg-white hover:border-primary/20"
                )}
              >
                <h4 className="font-semibold text-text-primary mb-1">{playlist.title}</h4>
                <p className="text-xs text-text-secondary line-clamp-2">{playlist.description}</p>
                <p className="text-xs text-primary mt-2 font-medium">{playlist.videos.length} videoclipuri</p>
              </button>
            ))}
          </div>
        </FadeUp>

        {/* Category Filter */}
        <FadeUp delay={0.1}>
          <div className="flex items-center gap-2 mb-10 overflow-x-auto pb-2">
            <button
              onClick={() => setActiveCategory(null)}
              className={cn(
                "px-4 py-2 rounded-full text-sm font-medium transition-all shrink-0 flex items-center gap-2",
                !activeCategory
                  ? "bg-primary text-white shadow-sm"
                  : "bg-white text-text-secondary hover:bg-gray-100 border border-border"
              )}
            >
              <Filter className="w-3.5 h-3.5" />
              Toate
            </button>
            {categories.map((category: string) => (
              <button
                key={category}
                onClick={() => setActiveCategory(activeCategory === category ? null : category)}
                className={cn(
                  "px-4 py-2 rounded-full text-sm font-medium transition-all shrink-0",
                  activeCategory === category
                    ? "bg-primary text-white shadow-sm"
                    : "bg-white text-text-secondary hover:bg-gray-100 border border-border"
                )}
              >
                {category}
              </button>
            ))}
          </div>
        </FadeUp>

        {/* Video Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {filteredVideos.map((video: typeof filteredVideos[number], index: number) => {
            const categoryStyle = categoryColors[video.category];

            return (
              <FadeUp key={video.id} delay={index * 0.08}>
                <a
                  href={`https://www.youtube.com/watch?v=${video.videoId}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block bg-background rounded-2xl border border-border overflow-hidden shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300"
                >
                  {/* Thumbnail */}
                  <div className="relative aspect-video overflow-hidden">
                    <Image
                      src={video.thumbnail}
                      alt={video.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                      <div className="w-16 h-16 rounded-full bg-white/90 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                        <Play className="w-7 h-7 text-primary ml-1" />
                      </div>
                    </div>
                    <div className="absolute bottom-3 right-3 bg-black/70 text-white text-xs px-2 py-1 rounded-md flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {video.duration}
                    </div>
                    {video.featured && (
                      <div className="absolute top-3 left-3 bg-accent/90 text-primary text-xs font-bold px-2.5 py-1 rounded-md">
                        Recomandat
                      </div>
                    )}
                  </div>

                  {/* Content */}
                  <div className="p-5">
                    <div className="flex items-center gap-2 mb-3">
                      <span className={cn("text-xs font-medium px-2.5 py-1 rounded-full", categoryStyle)}>
                        {video.category}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-text-primary mb-2 group-hover:text-primary transition-colors line-clamp-2">
                      {video.title}
                    </h3>
                    <p className="text-text-secondary text-sm leading-relaxed line-clamp-2 mb-3">
                      {video.description}
                    </p>
                    <p className="text-xs text-text-secondary">
                      {new Date(video.date).toLocaleDateString("ro-RO", { day: "numeric", month: "long", year: "numeric" })}
                    </p>
                  </div>
                </a>
              </FadeUp>
            );
          })}
        </div>

        {filteredVideos.length === 0 && (
          <div className="text-center py-12">
            <p className="text-text-secondary text-lg">
              Nu există videoclipuri în această categorie.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}