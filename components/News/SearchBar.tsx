"use client";

import React from "react";
import { Search } from "lucide-react";

export default function SearchBar() {
  return (
    <div className="relative">
      <label htmlFor="news-search" className="sr-only">
        Caută în știri
      </label>
      <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary" />
      <input
        type="text"
        id="news-search"
        placeholder="Caută știri..."
        className="w-full pl-11 pr-4 py-3 bg-white border border-border rounded-xl text-sm text-text-primary placeholder:text-text-secondary/50 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/30 transition-all"
      />
    </div>
  );
}