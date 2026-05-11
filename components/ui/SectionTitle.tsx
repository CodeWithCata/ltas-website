import React from "react";
import { cn } from "@/lib/utils";

interface SectionTitleProps {
  title: string;
  subtitle?: string;
  alignment?: "left" | "center";
  className?: string;
  accent?: "primary" | "gold";
}

export default function SectionTitle({
  title,
  subtitle,
  alignment = "center",
  className,
  accent = "primary",
}: SectionTitleProps) {
  const accentColors = {
    primary: "bg-primary",
    gold: "bg-accent",
  };

  return (
    <div
      className={cn(
        "max-w-2xl",
        alignment === "center" && "mx-auto text-center",
        className
      )}
    >
      <div
        className={cn(
          "w-12 h-1 rounded-full mb-6",
          accentColors[accent],
          alignment === "center" && "mx-auto"
        )}
      />
      <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-text-primary leading-tight tracking-tight">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-lg md:text-xl text-text-secondary leading-relaxed max-w-xl">
          {subtitle}
        </p>
      )}
    </div>
  );
}