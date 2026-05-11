"use client";
import Image from "next/image";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { mainNavigation } from "@/lib/data/home/navigation";
import Button from "@/components/ui/Button";
import MobileMenu from "./MobileMenu";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const pathname = usePathname();
  const isHomePage = pathname === "/";

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll(); // Check initial state
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen]);

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
          isScrolled
            ? "bg-white/95 backdrop-blur-xl shadow-lg shadow-black/[0.03] border-b border-border/50"
            : isHomePage
            ? "bg-transparent pt-4"
            : "bg-white/95 backdrop-blur-xl shadow-sm border-b border-border/30"
        )}
      >
        <nav
          className={cn(
            "mx-auto transition-all duration-500",
            isScrolled
              ? "max-w-7xl px-4 sm:px-6 lg:px-8"
              : isHomePage
              ? "max-w-[90rem] px-6 sm:px-8 lg:px-12"
              : "max-w-7xl px-4 sm:px-6 lg:px-8"
          )}
        >
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
           <Link
  href="/"
  className="flex items-center gap-3 group shrink-0"
  aria-label="Pagina principală"
>
  <div className="relative">
    <Image
      src="/home/NavbarLogo.png"
      alt="Liceul Teoretic Anghel Saligny"
      width={44}
      height={44}
      className="w-12 h-12 object-contain group-hover:scale-105 transition-transform duration-300 rounded-full"
      priority
    />
  </div>
  <div className="hidden sm:block">
    <p
      className={cn(
        "text-[11px] font-medium leading-tight tracking-wide uppercase transition-colors duration-300",
        isScrolled || !isHomePage
          ? "text-text-secondary"
          : "text-white/70"
      )}
    >
      Liceul Teoretic
    </p>
    <p
      className={cn(
        "text-[15px] font-bold leading-tight tracking-tight transition-colors duration-300",
        isScrolled || !isHomePage
          ? "text-primary hover:text-red-700"
          : "text-white"
      )}
    >
      Anghel Saligny
    </p>
  </div>
</Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-0.5">
              {mainNavigation.map((item) => {
                const isActive = pathname === item.href || pathname.startsWith(item.href + "/");

                return (
                  <div
                    key={item.href}
                    className="relative"
                    onMouseEnter={() => setActiveDropdown(item.href)}
                    onMouseLeave={() => setActiveDropdown(null)}
                  >
                    <Link
                      href={item.href}
                      className={cn(
                        "relative px-3.5 py-2 rounded-lg text-[14px] font-medium transition-all duration-300 flex items-center gap-1",
                        isActive
                          ? isScrolled || !isHomePage
                            ? "text-primary"
                            : "text-white"
                          : isScrolled || !isHomePage
                          ? "text-text-secondary hover:text-text-primary hover:bg-gray-100/80"
                          : "text-white/75 hover:text-white hover:bg-white/10"
                      )}
                    >
                      {item.label}
                      {item.children && (
                        <ChevronDown
                          className={cn(
                            "w-3.5 h-3.5 transition-transform duration-300",
                            activeDropdown === item.href && "rotate-180"
                          )}
                        />
                      )}

                      {/* Active indicator */}
                      {isActive && (
                        <span
                          className={cn(
                            "absolute bottom-0 left-1/2 -translate-x-1/2 w-5 h-0.5 rounded-full transition-colors duration-300",
                            isScrolled || !isHomePage ? "bg-primary" : "bg-white"
                          )}
                        />
                      )}
                    </Link>

                    {/* Dropdown */}
                    {item.children && activeDropdown === item.href && (
                      <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-60 bg-white rounded-2xl shadow-xl shadow-black/5 border border-border/60 py-3 animate-in fade-in slide-in-from-top-2 duration-200 overflow-hidden">
                        <div className="px-2">
                          {item.children.map((child) => (
                            <Link
                              key={child.href}
                              href={child.href}
                              className="block px-4 py-2.5 rounded-xl text-[14px] text-text-secondary hover:text-primary hover:bg-primary/[0.04] transition-all duration-200"
                            >
                              {child.label}
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* CTA + Mobile Toggle */}
            <div className="flex items-center gap-3">
              {/* CTA Button */}
              <div className="hidden lg:block">
                <Button
                  variant={isScrolled || !isHomePage ? "primary" : "outline"}
                  size="sm"
                  href="/admissions"
                  className="shadow-sm"
                >
                  Admitere 2026
                </Button>
              </div>

              {/* Mobile Menu Toggle */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className={cn(
                  "lg:hidden p-2.5 rounded-xl transition-all duration-300",
                  isScrolled || !isHomePage
                    ? "text-text-primary hover:bg-gray-100"
                    : "text-white hover:bg-white/10"
                )}
                aria-label={isMobileMenuOpen ? "Închide meniul" : "Deschide meniul"}
                aria-expanded={isMobileMenuOpen}
              >
                {isMobileMenuOpen ? (
                  <X className="w-5 h-5" />
                ) : (
                  <Menu className="w-5 h-5" />
                )}
              </button>
            </div>
          </div>
        </nav>
      </header>

      {/* Mobile Menu */}
      <MobileMenu
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
      />
    </>
  );
}