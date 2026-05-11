import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Calendar, ArrowRight } from "lucide-react";
import FadeUp from "@/components/animations/FadeUp";
import { allNewsArticles } from "@/lib/data/news/articles";

export default function FeaturedNews() {
  const featuredArticles = allNewsArticles.filter((a) => a.featured).slice(0, 1);
  const article = featuredArticles[0];

  if (!article) return null;

  const formattedDate = new Date(article.date).toLocaleDateString("ro-RO", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <section className="pb-8 md:pb-12 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeUp>
          <Link
            href={`/news/${article.slug}`}
            className="group block bg-white rounded-3xl border border-border overflow-hidden shadow-sm hover:shadow-lg transition-all duration-500"
          >
            <div className="grid md:grid-cols-2">
              {/* Image */}
              <div className="relative aspect-[16/10] md:aspect-auto overflow-hidden">
                <Image
                  src={article.image}
                  alt={article.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 50vw"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-white/10 md:hidden" />
              </div>

              {/* Content */}
              <div className="p-6 sm:p-10 lg:p-12 flex flex-col justify-center">
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-xs font-semibold text-primary bg-primary/10 px-3 py-1.5 rounded-full">
                    {article.category}
                  </span>
                  <span className="flex items-center gap-1.5 text-xs text-text-secondary">
                    <Calendar className="w-3.5 h-3.5" />
                    <time dateTime={article.date}>{formattedDate}</time>
                  </span>
                </div>

                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-text-primary leading-tight mb-4 group-hover:text-primary transition-colors">
                  {article.title}
                </h2>

                <p className="text-text-secondary leading-relaxed mb-6 line-clamp-3">
                  {article.excerpt}
                </p>

                <span className="inline-flex items-center gap-2 text-primary font-medium group-hover:gap-3 transition-all">
                  <span>Citește articolul</span>
                  <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </div>
          </Link>
        </FadeUp>
      </div>
    </section>
  );
}