export interface ErasmusProject {
  id: string;
  title: string;
  country: string;
  flag: string;
  description: string;
  year: string;
  image: string;
  participants: number;
}

export const erasmusProjects: ErasmusProject[] = [
  {
    id: "1",
    title: "Educație Digitală pentru Viitor",
    country: "Franța",
    flag: "🇫🇷",
    description:
      "Schimb de bune practici în educația digitală cu Liceul Ampère din Lyon. 30 de elevi au participat la ateliere de robotică și programare.",
    year: "2025-2026",
    image: "/olympiad.jpg",
    participants: 30,
  },
  {
    id: "2",
    title: "Patrimoniu Cultural European",
    country: "Italia",
    flag: "🇮🇹",
    description:
      "Proiect de colaborare cu o școală din Roma, axat pe conservarea patrimoniului cultural prin tehnologie și artă.",
    year: "2024-2025",
    image: "/olympiad.jpg",
    participants: 25,
  },
  {
    id: "3",
    title: "Sustainability in Schools",
    country: "Germania",
    flag: "🇩🇪",
    description:
      "Proiect de sustenabilitate cu un liceu din Berlin. Elevii noștri au dezvoltat soluții eco-friendly pentru comunitatea locală.",
    year: "2024-2025",
    image: "/olympiad.jpg",
    participants: 20,
  },
  {
    id: "4",
    title: "Youth Entrepreneurship",
    country: "Spania",
    flag: "🇪🇸",
    description:
      "Workshop-uri de antreprenoriat pentru tineri, organizate în parteneriat cu o școală din Barcelona. Elevii și-au dezvoltat propriile planuri de afaceri.",
    year: "2023-2024",
    image: "/olympiad.jpg",
    participants: 28,
  },
  {
    id: "5",
    title: "Știință fără Frontiere",
    country: "Olanda",
    flag: "🇳🇱",
    description:
      "Colaborare științifică cu o instituție din Amsterdam. Proiecte comune de cercetare în biologie moleculară și fizică aplicată.",
    year: "2023-2024",
    image: "/olympiad.jpg",
    participants: 22,
  },
  {
    id: "6",
    title: "Arte și Dialog Intercultural",
    country: "Grecia",
    flag: "🇬🇷",
    description:
      "Proiect artistic care explorează legăturile culturale dintre România și Grecia prin teatru, muzică și arte vizuale.",
    year: "2022-2023",
    image: "/olympiad.jpg",
    participants: 18,
  },
];