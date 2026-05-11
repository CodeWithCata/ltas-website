import { GraduationCap, CalendarDays, Megaphone, ClipboardCheck } from "lucide-react";

export const quickAccessItems = [
  {
    id: "admissions",
    title: "Admitere",
    description: "Informații complete pentru admiterea în anul școlar 2025-2026",
    icon: "GraduationCap",
    href: "/admissions",
    color: "primary",
  },
  {
    id: "schedule",
    title: "Orar",
    description: "Orarul actualizat pentru toate clasele și specializările",
    icon: "CalendarDays",
    href: "/academic#schedule",
    color: "blue",
  },
  {
    id: "announcements",
    title: "Anunțuri",
    description: "Comunicări importante, evenimente și noutăți administrative",
    icon: "Megaphone",
    href: "/news",
    color: "amber",
  },
  {
    id: "exams",
    title: "Examene",
    description: "Calendar BAC, Evaluare Națională și olimpiade școlare",
    icon: "ClipboardCheck",
    href: "/exams",
    color: "emerald",
  },
] as const;