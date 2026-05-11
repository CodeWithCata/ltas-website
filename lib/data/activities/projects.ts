export interface StudentProject {
  id: string;
  title: string;
  category: "Știință" | "Tehnologie" | "Artă" | "Social" | "Mediu";
  description: string;
  year: string;
  image: string;
  students: string[];
  teacher: string;
  achievements?: string[];
  link?: string;
  featured?: boolean;
}

export const studentProjects: StudentProject[] = [
  {
    id: "1",
    title: "Sistem automat de irigații pentru grădina școlii",
    category: "Tehnologie",
    description:
      "Un proiect hardware și software care implementează un sistem automat de irigații, utilizând senzori de umiditate și o aplicație web pentru monitorizare.",
    year: "2025-2026",
    image: "/ziuaPortilor.jpg",
    students: ["Andrei Popescu (XII-A)", "Maria Ionescu (XII-A)", "Cristian Vlad (XI-B)"],
    teacher: "Prof. Cristian Dumitrescu",
    achievements: [
      "Premiul I la Concursul Județean de Inovație",
      "Prezentat la Târgul Național de Știință",
    ],
    featured: true,
  },
  {
    id: "2",
    title: "Revista digitală a liceului",
    category: "Artă",
    description:
      "Publicație online lunară care conține articole scrise de elevi, interviuri cu profesori, recenzii de carte și știri din viața școlii.",
    year: "2025-2026",
    image: "/ziuaPortilor.jpg",
    students: ["Elena Dumitrescu (XI-C)", "Alexandru Marin (X-C)"],
    teacher: "Prof. Mihaela Ionescu",
    achievements: ["Peste 1000 de cititori pe lună", "Mențiune la Concursul Național de Jurnalism Școlar"],
  },
  {
    id: "3",
    title: "Studiu privind calitatea aerului în Cernavodă",
    category: "Mediu",
    description:
      "Proiect de cercetare care monitorizează calitatea aerului în diverse zone ale orașului folosind senzori construiți de elevi și analiză statistică.",
    year: "2024-2025",
    image: "/ziuaPortilor.jpg",
    students: ["Ioana Gheorghe (XII-B)", "Răzvan Stoica (XII-B)"],
    teacher: "Prof. Adriana Stancu",
    achievements: [
      "Premiul Special la Concursul Național de Ecologie",
      "Colaborare cu Agenția de Mediu Constanța",
    ],
  },
  {
    id: "4",
    title: "Aplicație mobilă pentru orarul școlar",
    category: "Tehnologie",
    description:
      "Aplicație Android și iOS care permite elevilor să își vizualizeze orarul, să primească notificări despre modificări și să acceseze resurse educaționale.",
    year: "2024-2025",
    image: "/ziuaPortilor.jpg",
    students: ["Vlad Dumitru (XII-A)", "Ana Popa (XI-A)"],
    teacher: "Prof. Cristian Dumitrescu",
    featured: true,
  },
  {
    id: "5",
    title: "Campanie de conștientizare: Siguranța online",
    category: "Social",
    description:
      "O campanie desfășurată în școlile din oraș pentru educarea elevilor din ciclul gimnazial cu privire la pericolele din mediul online.",
    year: "2024-2025",
    image: "/ziuaPortilor.jpg",
    students: ["Diana Matei (XI-C)", "George Anghel (XI-C)"],
    teacher: "Prof. Mihaela Ionescu",
    achievements: ["Peste 500 de elevi informați", "Parteneriat cu Poliția Locală"],
  },
  {
    id: "6",
    title: "Energia viitorului - panouri solare DIY",
    category: "Știință",
    description:
      "Construirea unui panou solar funcțional din materiale reciclate, demonstrând principiile energiei regenerabile la scară mică.",
    year: "2024-2025",
    image: "/ziuaPortilor.jpg",
    students: ["Ștefan Costea (XII-A)", "Bianca Radu (XII-A)"],
    teacher: "Prof. Adrian Popa",
    achievements: ["Premiul II la Concursul Regional de Fizică Aplicată"],
  },
];