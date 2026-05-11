import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Calendar, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import type { NewsItem } from "@/lib/data/home/news";

interface NewsCardProps {
  news: NewsItem;
  className?: string;
}

export default function NewsCard({ news, className }: NewsCardProps) {
  const formattedDate = new Date(news.date).toLocaleDateString("ro-RO", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <Link
      href={`/news/${news.slug}`}
      className={cn(
        "group block bg-white rounded-2xl border border-border overflow-hidden shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300",
        className
      )}
    >
      {/* Image */}
      <div className="relative aspect-[16/10] overflow-hidden">
        <Image
          src={news.image}
          alt={news.title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
        {/* Category Badge */}
        <span className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm text-primary text-xs font-semibold px-3 py-1.5 rounded-full shadow-sm">
          {news.category}
        </span>
      </div>

      {/* Content */}
      <div className="p-5 sm:p-6">
        <div className="flex items-center gap-2 text-text-secondary text-sm mb-3">
          <Calendar className="w-4 h-4" />
          <time dateTime={news.date}>{formattedDate}</time>
        </div>
        <h3 className="text-lg font-semibold text-text-primary leading-snug mb-3 group-hover:text-primary transition-colors line-clamp-2">
          {news.title}
        </h3>
        <p className="text-text-secondary text-sm leading-relaxed line-clamp-3 mb-4">
          {news.excerpt}
        </p>
        <span className="inline-flex items-center gap-1.5 text-sm font-medium text-primary group-hover:translate-x-1 transition-transform duration-300">
          <span>Citește mai mult</span>
          <ArrowRight className="w-4 h-4" />
        </span>
      </div>
    </Link>
  );
}