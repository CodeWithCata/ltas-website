"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { MapPin, Phone, Mail, ArrowUp, GraduationCap, Trophy, Users, TrendingUp } from "lucide-react";
import { siteConfig } from "@/lib/data/home/site-config";
import { footerLinks } from "@/lib/data/home/footer";
import Image from "next/image";
interface FooterLink {
  label: string;
  href: string;
}

interface FooterLinkColumn {
  title: string;
  links: FooterLink[];
}

// Simple SVG brand icons
const FacebookIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
);

const InstagramIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
);

const YoutubeIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29.94 29.94 0 0 0 1 11.75a29.94 29.94 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29.94 29.94 0 0 0 .46-5.25 29.94 29.94 0 0 0-.46-5.33z"/><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"/></svg>
);

const stats = [
  { icon: GraduationCap, value: "52+", label: "Ani" },
  { icon: Users, value: "1200+", label: "Elevi" },
  { icon: Trophy, value: "98%", label: "BAC" },
];

const socialLinks = [
  { icon: FacebookIcon, href: siteConfig.social.facebook, label: "Facebook" },
  { icon: InstagramIcon, href: siteConfig.social.instagram, label: "Instagram" },
  { icon: YoutubeIcon, href: siteConfig.social.youtube, label: "Youtube" },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const columns: FooterLinkColumn[] = Object.values(footerLinks);
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 500);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

   return (
    <footer className="relative bg-[#1a0a0a] text-white overflow-hidden">
      {/* Gradient Top Border */}
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-accent to-transparent opacity-70 z-10" />

      {/* Geometric Grid Lines */}
      <div
        className="absolute inset-0 opacity-[0.15] pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.3) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.3) 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
        }}
      />

      {/* Bookshelf Silhouettes - Left */}
      <div
        className="absolute left-0 top-0 bottom-0 w-32 lg:w-48 opacity-[0.03]  lg:opacity-[0.10] pointer-events-none"
        style={{
          backgroundImage: `
            repeating-linear-gradient(
              90deg,
              transparent,
              transparent 4px,
              rgba(255,255,255,0.8) 4px,
              rgba(255,255,255,0.8) 5px,
              transparent 5px,
              transparent 12px,
              rgba(255,255,255,0.6) 12px,
              rgba(255,255,255,0.6) 13px,
              transparent 13px,
              transparent 20px,
              rgba(255,255,255,0.9) 20px,
              rgba(255,255,255,0.9) 21px,
              transparent 21px,
              transparent 28px,
              rgba(255,255,255,0.5) 28px,
              rgba(255,255,255,0.5) 29px,
              transparent 29px,
              transparent 36px,
              rgba(255,255,255,0.7) 36px,
              rgba(255,255,255,0.7) 37px,
              transparent 37px,
              transparent 45px,
              rgba(255,255,255,0.8) 45px,
              rgba(255,255,255,0.8) 46px,
              transparent 46px,
              transparent 54px,
              rgba(255,255,255,0.6) 54px,
              rgba(255,255,255,0.6) 55px,
              transparent 55px,
              transparent 60px
            ),
            linear-gradient(
              to bottom,
              rgba(255,255,255,0.15) 0%,
              rgba(255,255,255,0.3) 30%,
              rgba(255,255,255,0.15) 60%,
              transparent 100%
            )
          `,
        }}
      />

      {/* Bookshelf Silhouettes - Right */}
      <div
        className="absolute right-0 top-0 bottom-0 w-32 lg:w-48 opacity-[0.03]  lg:opacity-[0.10] pointer-events-none"
        style={{
          backgroundImage: `
            repeating-linear-gradient(
              90deg,
              transparent,
              transparent 4px,
              rgba(255,255,255,0.6) 4px,
              rgba(255,255,255,0.6) 5px,
              transparent 5px,
              transparent 10px,
              rgba(255,255,255,0.9) 10px,
              rgba(255,255,255,0.9) 11px,
              transparent 11px,
              transparent 18px,
              rgba(255,255,255,0.7) 18px,
              rgba(255,255,255,0.7) 19px,
              transparent 19px,
              transparent 25px,
              rgba(255,255,255,0.5) 25px,
              rgba(255,255,255,0.5) 26px,
              transparent 26px,
              transparent 35px,
              rgba(255,255,255,0.8) 35px,
              rgba(255,255,255,0.8) 36px,
              transparent 36px,
              transparent 42px,
              rgba(255,255,255,0.7) 42px,
              rgba(255,255,255,0.7) 43px,
              transparent 43px,
              transparent 52px,
              rgba(255,255,255,0.6) 52px,
              rgba(255,255,255,0.6) 53px,
              transparent 53px,
              transparent 60px
            ),
            linear-gradient(
              to bottom,
              rgba(255,255,255,0.1) 0%,
              rgba(255,255,255,0.25) 40%,
              rgba(255,255,255,0.1) 70%,
              transparent 100%
            )
          `,
        }}
      />

      {/* Main Footer */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
        <div className="grid grid-cols-2 md:grid-cols-6 gap-10 md:gap-8">
          {/* Brand Column */}
          <div className="col-span-2">
            {/* Logo with glow */}
         <Link href="/" className="flex items-center gap-3 mb-6 group">
  <div className="relative">
    <div className="absolute inset-0 bg-accent/20 rounded-xl blur-lg group-hover:bg-accent/30 transition-all duration-500" />
    <Image
      src="/home/NavbarLogo.png"
      alt="Liceul Teoretic Anghel Saligny"
      width={44}
      height={44}
      className="relative w-14 h-14 object-contain group-hover:scale-105 transition-transform duration-300 rounded-full"
    />
  </div>
  <div>
    <p className="text-white/50 text-[11px] font-medium uppercase tracking-wider">
      Liceul Teoretic
    </p>
    <p className="text-white font-bold text-lg">  
      Anghel Saligny
    </p>
  </div>
</Link>

            <p className="text-white/50 text-sm leading-relaxed mb-6 max-w-xs">
              Tradiție, excelență și inovație în educație. Formăm caractere și
              construim viitorul de peste 50 de ani.
            </p>

            {/* Contact Info */}
            <div className="space-y-2.5">
              <a
                href={`tel:${siteConfig.phone}`}
                className="group flex items-center gap-2.5 text-white/50 hover:text-accent transition-all duration-300 text-sm"
              >
                <span className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center group-hover:bg-accent/10 transition-colors">
                  <Phone className="w-3.5 h-3.5" />
                </span>
                {siteConfig.phone}
              </a>
              <a
                href={`mailto:${siteConfig.email}`}
                className="group flex items-center gap-2.5 text-white/50 hover:text-accent transition-all duration-300 text-sm"
              >
                <span className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center group-hover:bg-accent/10 transition-colors">
                  <Mail className="w-3.5 h-3.5" />
                </span>
                {siteConfig.email}
              </a>
              <div className="group flex items-start gap-2.5 text-white/50 text-sm">
                <span className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center shrink-0 mt-0.5">
                  <MapPin className="w-3.5 h-3.5" />
                </span>
                <span className="max-w-[200px] leading-relaxed">{siteConfig.address}</span>
              </div>
            </div>
          </div>

          {/* Link Columns with hover line */}
          {columns.map((column) => (
            <div key={column.title}>
              <h4 className="relative text-white font-semibold text-sm mb-6 pb-3 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-6 after:h-[2px] after:bg-accent/60 after:rounded-full">
                {column.title}
              </h4>
              <ul className="space-y-2.5">
                {column.links.map((link: FooterLink) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="group relative inline-block text-white/50 hover:text-accent transition-colors duration-300 text-sm py-1"
                    >
                      <span className="relative z-10">{link.label}</span>
                      <span className="absolute left-0 bottom-0 w-0 h-px bg-accent/50 rounded-full transition-all duration-300 group-hover:w-full" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="relative border-t border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-5">
            <p className="text-white/30 text-xs">
              &copy; {currentYear} {siteConfig.name}. Toate drepturile rezervate.
            </p>
            <div className="flex items-center gap-1">
              {socialLinks.map((social) => (
                <Link
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 text-white/40 hover:text-accent hover:bg-white/5 rounded-lg transition-all duration-300"
                  aria-label={social.label}
                >
                  <social.icon className="w-3.5 h-3.5" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Back to Top Button */}
      <button
        onClick={scrollToTop}
        className={`fixed bottom-8 right-8 z-50 w-11 h-11 rounded-xl bg-accent text-primary font-bold shadow-lg shadow-accent/20 hover:shadow-accent/30 hover:scale-110 active:scale-95 transition-all duration-300 flex items-center justify-center ${
          showScrollTop ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"
        }`}
        aria-label="Înapoi sus"
      >
        <ArrowUp className="w-5 h-5" />
      </button>
      {/* Large "Anghel Saligny" watermark */}
<div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none opacity-[0.03]">
  <p className="text-white text-[10rem] md:text-[15rem] font-black tracking-tighter leading-relaxed whitespace-nowrap">
    Anghel Saligny
  </p>
</div>  
    </footer>
  );
}