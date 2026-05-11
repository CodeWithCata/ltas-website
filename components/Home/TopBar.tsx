import React from "react";
import { Phone, Mail } from "lucide-react";
import Link from "next/link";
import { topBarInfo } from "@/lib/data/home/navigation";
import { siteConfig } from "@/lib/data/home/site-config";

// Simple SVG brand icons
const FacebookIcon = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

const InstagramIcon = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const YoutubeIcon = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29.94 29.94 0 0 0 1 11.75a29.94 29.94 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29.94 29.94 0 0 0 .46-5.25 29.94 29.94 0 0 0-.46-5.33z" />
    <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" />
  </svg>
);

export default function TopBar() {
  return (
    <div className="relative z-50 bg-primary-dark text-white/80 text-[13px]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-9">
          {/* Contact Info */}
          <div className="flex items-center gap-5">
            <a
              href={`tel:${topBarInfo.phone}`}
              className="flex items-center gap-1.5 hover:text-white transition-colors"
              aria-label="Număr de telefon"
            >
              <Phone className="w-3 h-3" />
              <span className="hidden sm:inline">{topBarInfo.phone}</span>
            </a>
            <span className="w-px h-3 bg-white/20 hidden sm:block" />
            <a
              href={`mailto:${topBarInfo.email}`}
              className="flex items-center gap-1.5 hover:text-white transition-colors"
              aria-label="Adresă de email"
            >
              <Mail className="w-3 h-3" />
              <span className="hidden sm:inline">{topBarInfo.email}</span>
            </a>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-0.5">
            <Link
              href={siteConfig.social.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="p-1.5 hover:text-white transition-colors rounded-md hover:bg-white/10"
              aria-label="Facebook"
            >
              <FacebookIcon />
            </Link>
            <Link
              href={siteConfig.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="p-1.5 hover:text-white transition-colors rounded-md hover:bg-white/10"
              aria-label="Instagram"
            >
              <InstagramIcon />
            </Link>
            <Link
              href={siteConfig.social.youtube}
              target="_blank"
              rel="noopener noreferrer"
              className="p-1.5 hover:text-white transition-colors rounded-md hover:bg-white/10"
              aria-label="Youtube"
            >
              <YoutubeIcon />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}