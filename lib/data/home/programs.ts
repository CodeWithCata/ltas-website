// lib/data/home/programs.ts

import {
  Binary,
  Microscope,
  BookOpen,
  Users,
  Globe,
} from "lucide-react";

export interface Program {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  icon: string;
  color: "primary" | "blue" | "purple" | "emerald" | "amber";
  subjects: string[];
  cardBg?: string; // Optional — can be an image path or a class string; falls back to defaultCardBgMap
}

export const educationalPrograms: Program[] = [
  {
    id: "mate-info",
    title: "Matematică-Informatică",
    subtitle: "Profil Real",
    description:
      "Pregătire avansată în matematică și informatică, cu accent pe gândirea algoritmică și programare. Cea mai căutată specializare, cu rezultate remarcabile la BAC și admitere.",
    icon: "Binary",
    color: "primary",
    subjects: ["Matematică", "Informatică", "Fizică", "Programare C++"],
    cardBg: "/home/cardBgMateInfo.png",
  },
  {
    id: "stiinte-naturii",
    title: "Științe ale Naturii",
    subtitle: "Profil Real",
    description:
      "Studiu aprofundat al biologiei, chimiei și fizicii, pentru elevii pasionați de științele vieții. Parteneriate cu facultăți de medicină și laboratoare de cercetare.",
    icon: "Microscope",
    color: "emerald",
    subjects: ["Biologie", "Chimie", "Fizică", "Anatomie"],
    cardBg: "/home/cardBgStiinte.png",
  },
  {
    id: "filologie",
    title: "Filologie",
    subtitle: "Profil Uman",
    description:
      "Formare solidă în limba și literatura română, limbi străine moderne și cultură generală. Dezvoltă abilități de comunicare, analiză critică și exprimare creativă.",
    icon: "BookOpen",
    color: "purple",
    subjects: ["Română", "Engleză", "Franceză", "Latină"],
    cardBg: "/home/cardBgFilo.png",
  },
];

// Fallback: brand-only subtle backgrounds (no blue-*, purple-*, emerald-*)
export const defaultCardBgMap: Record<Program["color"], string> = {
  primary: "bg-neutral-50",
  blue: "bg-neutral-100/50",
  purple: "bg-neutral-50/80",
  emerald: "bg-stone-50",
  amber: "bg-amber-50/30",
};