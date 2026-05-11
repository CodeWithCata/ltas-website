"use client";

import React, { useState } from "react";
import { cn } from "@/lib/utils";
import { newsCategories, type NewsCategory } from "@/lib/data/news/categories";

export default function Categories() {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  return (
    <div className="bg-white rounded-2xl border border-border p-5">
      <h3 className="font-semibold text-text-primary mb-4">Categorii</h3>
      <div className="space-y-1">
        <button
          onClick={() => setActiveCategory(null)}
          className={cn(
            "w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm transition-all",
            !activeCategory
              ? "bg-primary/10 text-primary font-medium"
              : "text-text-secondary hover:bg-gray-50"
          )}
        >
          <span>Toate</span>
          <span className="text-xs bg-gray-100 px-2 py-0.5 rounded-full">
            {newsCategories.reduce((sum: number, c: NewsCategory) => sum + c.count, 0)}
          </span>
        </button>
        {newsCategories.map((category: typeof newsCategories[number]) => (
          <button
            key={category.id}
            onClick={() => setActiveCategory(activeCategory === category.slug ? null : category.slug)}
            className={cn(
              "w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm transition-all",
              activeCategory === category.slug
                ? "bg-primary/10 text-primary font-medium"
                : "text-text-secondary hover:bg-gray-50"
            )}
          >
            <span>{category.name}</span>
            <span className="text-xs bg-gray-100 px-2 py-0.5 rounded-full">
              {category.count}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}