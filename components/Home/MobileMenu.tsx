"use client";
import Image from "next/image";
import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { mainNavigation } from "@/lib/data/home/navigation";
import Button from "@/components/ui/Button";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  const pathname = usePathname();
  const [expandedItems, setExpandedItems] = useState<Set<string>>(new Set());

  const toggleExpand = (href: string) => {
    const newExpanded = new Set(expandedItems);
    if (newExpanded.has(href)) {
      newExpanded.delete(href);
    } else {
      newExpanded.add(href);
    }
    setExpandedItems(newExpanded);
  };

  return (
    <>
      {/* Backdrop */}
      <div
        className={cn(
          "fixed inset-0 bg-black/50 backdrop-blur-sm z-40 transition-opacity duration-300 lg:hidden",
          isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        )}
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Menu Panel */}
      <div
        className={cn(
          "fixed top-0 right-0 h-full w-full max-w-sm bg-white shadow-2xl z-50 transition-transform duration-300 ease-in-out lg:hidden flex flex-col",
          isOpen ? "translate-x-0" : "translate-x-full"
        )}
        role="dialog"
        aria-modal="true"
        aria-label="Meniu mobil"
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-border">
     <Link
  href="/"
  onClick={onClose}
  className="flex items-center gap-3"
>
  <Image
    src="/home/NavbarLogo.png"
    alt="Liceul Teoretic Anghel Saligny"
    width={40}
    height={40}
    className="w-10 h-10 object-contain"
  />
  <div>
    <p className="font-semibold text-sm text-text-primary">
      Liceul Teoretic
    </p>
    <p className="font-bold text-base text-primary">
      Anghel Saligny
    </p>
  </div>
</Link>
          <button
            onClick={onClose}
            className="p-2 text-text-secondary hover:text-text-primary transition-colors rounded-lg hover:bg-gray-100"
            aria-label="Închide meniul"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Navigation */}
        <div className="flex-1 overflow-y-auto py-4 px-4">
          <nav className="space-y-1">
            {mainNavigation.map((item) => (
              <div key={item.href}>
                {item.children ? (
                  <button
                    onClick={() => toggleExpand(item.href)}
                    className={cn(
                      "w-full flex items-center justify-between px-3 py-3 rounded-xl text-left transition-colors",
                      pathname === item.href
                        ? "text-primary bg-primary/5 font-medium"
                        : "text-text-primary hover:bg-gray-50"
                    )}
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={cn(
                        "w-5 h-5 transition-transform duration-200",
                        expandedItems.has(item.href) && "rotate-180"
                      )}
                    />
                  </button>
                ) : (
                  <Link
                    href={item.href}
                    onClick={onClose}
                    className={cn(
                      "block px-3 py-3 rounded-xl transition-colors",
                      pathname === item.href
                        ? "text-primary bg-primary/5 font-medium"
                        : "text-text-primary hover:bg-gray-50"
                    )}
                  >
                    {item.label}
                  </Link>
                )}

                {/* Expandable children */}
                {item.children && expandedItems.has(item.href) && (
                  <div className="ml-4 mt-1 space-y-1 border-l-2 border-primary/20 pl-4">
                    {item.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        onClick={onClose}
                        className="block px-3 py-2.5 rounded-lg text-sm text-text-secondary hover:text-primary hover:bg-primary/5 transition-colors"
                      >
                        <span className="flex items-center gap-2">
                          <ChevronRight className="w-3.5 h-3.5" />
                          {child.label}
                        </span>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>
        </div>

        {/* CTA */}
        <div className="p-4 border-t border-border">
          <Button
            variant="primary"
            size="lg"
            href="/admissions"
            className="w-full"
            onClick={onClose}
          >
            Admitere 2025
          </Button>
        </div>
      </div>
    </>
  );
}