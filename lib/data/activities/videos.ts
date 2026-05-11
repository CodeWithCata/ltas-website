export interface VideoItem {
  id: string;
  title: string;
  description: string;
  platform: "youtube" | "vimeo";
  videoId: string;
  thumbnail: string;
  duration: string;
  date: string;
  category: "Academic" | "Evenimente" | "Erasmus" | "Tutoriale" | "Prezentare";
  featured?: boolean;
}

export interface VideoPlaylist {
  id: string;
  title: string;
  description: string;
  videos: string[]; // video IDs
}

export const schoolVideos: VideoItem[] = [
  {
    id: "1",
    title: "Prezentarea Liceului Teoretic Anghel Saligny",
    description:
      "Un tur virtual complet al liceului nostru: laboratoare, săli de clasă, bibliotecă și facilități sportive. Descoperiți unde se formează viitorii lideri.",
    platform: "youtube",
    videoId: "dQw4w9WgXcQ",
    thumbnail: "/images/videos/prezentare-liceu.jpg",
    duration: "4:32",
    date: "2026-03-10",
    category: "Prezentare",
    featured: true,
  },
  {
    id: "2",
    title: "Ziua Porților Deschise 2025 - Highlights",
    description:
      "Momentele cheie de la Ziua Porților Deschise. Ateliere demonstrative, tururi ghidate și impresii ale vizitatorilor.",
    platform: "youtube",
    videoId: "dQw4w9WgXcQ",
    thumbnail: "/images/videos/porti-deschise-2025.jpg",
    duration: "8:15",
    date: "2025-05-12",
    category: "Evenimente",
  },
  {
    id: "3",
    title: "Erasmus+ Lyon - Experiența noastră",
    description:
      "Elevii care au participat la schimbul de experiență din Lyon, Franța, povestesc despre aventura lor și ce au învățat.",
    platform: "youtube",
    videoId: "dQw4w9WgXcQ",
    thumbnail: "/images/videos/erasmus-lyon.jpg",
    duration: "12:45",
    date: "2025-04-20",
    category: "Erasmus",
  },
  {
    id: "4",
    title: "Tutorial: Rezolvarea subiectelor de BAC la Matematică",
    description:
      "Prof. Dr. Elena Marinescu explică pas cu pas rezolvarea subiectelor de Bacalaureat la Matematică. Resursă esențială pentru elevii de clasa a XII-a.",
    platform: "youtube",
    videoId: "dQw4w9WgXcQ",
    thumbnail: "/images/videos/tutorial-bac-mate.jpg",
    duration: "25:30",
    date: "2025-03-05",
    category: "Tutoriale",
    featured: true,
  },
  {
    id: "5",
    title: "Festivitatea de Absolvire 2025",
    description:
      "Înregistrarea completă a ceremoniei de absolvire a promoției 2025. Discursuri, premii și momentul aruncării tocilor.",
    platform: "youtube",
    videoId: "dQw4w9WgXcQ",
    thumbnail: "/images/videos/festivitate-2025.jpg",
    duration: "1:45:20",
    date: "2025-06-16",
    category: "Evenimente",
  },
  {
    id: "6",
    title: "Cum ne pregătim pentru Olimpiada de Informatică",
    description:
      "Elevii premianți la Olimpiada Națională de Informatică împărtășesc din strategiile și metodele lor de pregătire.",
    platform: "youtube",
    videoId: "dQw4w9WgXcQ",
    thumbnail: "/images/videos/pregatire-olimpiada-info.jpg",
    duration: "15:10",
    date: "2025-02-20",
    category: "Academic",
  },
  {
    id: "7",
    title: "Atelier de robotică - Construim un robot",
    description:
      "Demo live: elevii clubului de robotică asamblează și programează un robot pentru o competiție regională.",
    platform: "youtube",
    videoId: "dQw4w9WgXcQ",
    thumbnail: "/images/videos/atelier-robotica.jpg",
    duration: "18:45",
    date: "2025-01-15",
    category: "Academic",
  },
  {
    id: "8",
    title: "Interviu cu foști absolvenți - Ce fac acum?",
    description:
      "Foști elevi ai liceului, acum studenți și profesioniști de succes, povestesc cum i-a pregătit liceul pentru viitor.",
    platform: "youtube",
    videoId: "dQw4w9WgXcQ",
    thumbnail: "/images/videos/interviu-absolventi.jpg",
    duration: "22:00",
    date: "2024-12-10",
    category: "Prezentare",
  },
];

export const videoPlaylists: VideoPlaylist[] = [
  {
    id: "playlist-1",
    title: "Bacalaureat - Pregătire",
    description: "Tutoriale și resurse video pentru pregătirea examenului de Bacalaureat la toate disciplinele.",
    videos: ["4"],
  },
  {
    id: "playlist-2",
    title: "Evenimente 2024-2025",
    description: "Înregistrări de la cele mai importante evenimente ale anului școlar.",
    videos: ["2", "5"],
  },
  {
    id: "playlist-3",
    title: "Erasmus+ și Proiecte Internaționale",
    description: "Experiențele elevilor noștri în proiectele de colaborare europeană.",
    videos: ["3"],
  },
];