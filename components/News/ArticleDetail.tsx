"use client";

import React, { useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Calendar, Folder, Share2 } from "lucide-react";
import { gsap } from "gsap";
import { cn } from "@/lib/utils";
import Button from "@/components/ui/Button";
import NewsCard from "@/components/ui/NewsCard";
import FadeUp from "@/components/animations/FadeUp";
import type { NewsItem } from "@/lib/data/home/news";
import { allNewsArticles } from "@/lib/data/news/articles";

interface ArticleDetailProps {
  article: NewsItem;
}

export default function ArticleDetail({ article }: ArticleDetailProps) {
  const heroRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);

  const formattedDate = new Date(article.date).toLocaleDateString("ro-RO", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  // Related articles (same category, exclude current)
  const relatedArticles = allNewsArticles
    .filter((a) => a.category === article.category && a.id !== article.id)
    .slice(0, 3);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        titleRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }
      );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <article>
      {/* Hero */}
      <div ref={heroRef} className="relative pt-28 pb-12 md:pt-36 md:pb-16 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Back Button */}
          <Link
            href="/news"
            className="inline-flex items-center gap-2 text-sm text-text-secondary hover:text-primary transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            Înapoi la știri
          </Link>

          {/* Meta */}
          <div className="flex flex-wrap items-center gap-3 mb-6">
            <span className="text-xs font-semibold text-primary bg-primary/10 px-3 py-1.5 rounded-full">
              {article.category}
            </span>
            <span className="flex items-center gap-1.5 text-sm text-text-secondary">
              <Calendar className="w-4 h-4" />
              <time dateTime={article.date}>{formattedDate}</time>
            </span>
          </div>

          {/* Title */}
          <h1
            ref={titleRef}
            className="text-3xl sm:text-4xl md:text-5xl font-bold text-text-primary leading-tight tracking-tight mb-6"
          >
            {article.title}
          </h1>
        </div>
      </div>

      {/* Cover Image */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 -mt-4 mb-12">
        <FadeUp>
          <div className="relative aspect-[21/9] rounded-3xl overflow-hidden shadow-lg">
            <Image
              src={article.image}
              alt={article.title}
              fill
              className="object-cover"
              sizes="100vw"
              priority
            />
          </div>
        </FadeUp>
      </div>

      {/* Content */}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <FadeUp delay={0.1}>
          <div className="prose prose-lg max-w-none">
            <p className="text-lg text-text-secondary leading-relaxed mb-8">
              {article.excerpt}
            </p>
            <p className="text-text-secondary leading-relaxed mb-6">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod 
              tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim 
              veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex 
              ea commodo consequat.
            </p>
            <p className="text-text-secondary leading-relaxed mb-6">
              Duis aute irure dolor in reprehenderit in voluptate velit esse cillum 
              dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non 
              proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
            </p>
            <p className="text-text-secondary leading-relaxed mb-6">
              Sed ut perspiciatis unde omnis iste natus error sit voluptatem 
              accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae 
              ab illo inventore veritatis et quasi architecto beatae vitae dicta 
              sunt explicabo.
            </p>
          </div>
        </FadeUp>

        {/* Share */}
        <FadeUp delay={0.2}>
          <div className="flex items-center gap-4 pt-8 mt-8 border-t border-border">
            <span className="text-sm text-text-secondary flex items-center gap-2">
              <Share2 className="w-4 h-4" />
              Distribuie:
            </span>
            <Button variant="ghost" size="sm">
              Facebook
            </Button>
            <Button variant="ghost" size="sm">
              Twitter
            </Button>
            <Button variant="ghost" size="sm">
              LinkedIn
            </Button>
          </div>
        </FadeUp>
      </div>

      {/* Related Articles */}
      {relatedArticles.length > 0 && (
        <section className="py-20 md:py-28 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <FadeUp>
              <div className="flex items-center gap-3 mb-12">
                <Folder className="w-6 h-6 text-primary" />
                <h2 className="text-2xl font-bold text-text-primary">
                  Articole similare
                </h2>
              </div>
            </FadeUp>

            <div className="grid md:grid-cols-3 gap-6 md:gap-8">
              {relatedArticles.map((related: typeof relatedArticles[number], index: number) => (
                <FadeUp key={related.id} delay={index * 0.1}>
                  <NewsCard news={related} />
                </FadeUp>
              ))}
            </div>
          </div>
        </section>
      )}
    </article>
  );
}