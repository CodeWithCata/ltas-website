export interface EducationalTrack {
  id: string;
  title: string;
  profile: "Real" | "Uman";
  spots: number;
  cutoff2025: string;
  description: string;
  subjects: string[];
  color: string;
}

export const educationalTracks: EducationalTrack[] = [
  {
    id: "mate-info",
    title: "Matematică-Informatică",
    profile: "Real",
    spots: 30,
    cutoff2025: "9.45",
    description: "Specializare de top pentru pasionații de științe exacte și tehnologie.",
    subjects: ["Matematică", "Informatică", "Fizică"],
    color: "primary",
  },
  {
    id: "stiinte-naturii",
    title: "Științe ale Naturii",
    profile: "Real",
    spots: 30,
    cutoff2025: "9.15",
    description: "Pentru viitorii medici, farmaciști și cercetători.",
    subjects: ["Biologie", "Chimie", "Fizică"],
    color: "emerald",
  },
  {
    id: "filologie",
    title: "Filologie",
    profile: "Uman",
    spots: 30,
    cutoff2025: "8.80",
    description: "Excelență în comunicare, literatură și limbi străine.",
    subjects: ["Română", "Engleză", "Franceză"],
    color: "purple",
  },

];