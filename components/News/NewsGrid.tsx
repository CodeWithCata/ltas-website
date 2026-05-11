import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Calendar, ArrowRight } from "lucide-react";
import FadeUp from "@/components/animations/FadeUp";
import { allNewsArticles } from "@/lib/data/news/articles";

export default function NewsGrid() {
  const regularArticles = allNewsArticles.filter((a) => !a.featured);

  return (
    <div>
      {regularArticles.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-text-secondary text-lg">
            Nu există articole disponibile momentan.
          </p>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 gap-6 md:gap-8">
          {regularArticles.map((article: typeof regularArticles[number], index: number) => {
            const formattedDate = new Date(article.date).toLocaleDateString("ro-RO", {
              day: "numeric",
              month: "long",
              year: "numeric",
            });

            return (
              <FadeUp key={article.id} delay={index * 0.08}>
                <Link
                  href={`/news/${article.slug}`}
                  className="group block bg-white rounded-2xl border border-border overflow-hidden shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300"
                >
                  {/* Image */}
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image
                      src={article.image}
                      alt={article.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                    <span className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm text-primary text-xs font-semibold px-3 py-1.5 rounded-full shadow-sm">
                      {article.category}
                    </span>
                  </div>

                  {/* Content */}
                  <div className="p-5 sm:p-6">
                    <div className="flex items-center gap-2 text-text-secondary text-sm mb-3">
                      <Calendar className="w-4 h-4" />
                      <time dateTime={article.date}>{formattedDate}</time>
                    </div>
                    <h3 className="text-lg font-semibold text-text-primary leading-snug mb-3 group-hover:text-primary transition-colors line-clamp-2">
                      {article.title}
                    </h3>
                    <p className="text-text-secondary text-sm leading-relaxed line-clamp-3 mb-4">
                      {article.excerpt}
                    </p>
                    <span className="inline-flex items-center gap-1.5 text-sm font-medium text-primary group-hover:translate-x-1 transition-transform duration-300">
                      <span>Citește mai mult</span>
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  </div>
                </Link>
              </FadeUp>
            );
          })}
        </div>
      )}
    </div>
  );
}