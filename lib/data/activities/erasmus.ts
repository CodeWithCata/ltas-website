export interface ErasmusActivity {
  id: string;
  title: string;
  country: string;
  flag: string;
  description: string;
  year: string;
  image: string;
  participants: number;
  duration: string;
  objectives: string[];
}

export const erasmusActivities: ErasmusActivity[] = [
  {
    id: "1",
    title: "Educație Digitală pentru Viitor",
    country: "Franța",
    flag: "🇫🇷",
    description: "Schimb de bune practici în educația digitală. Elevii au participat la ateliere de robotică, programare și design digital.",
    year: "2025-2026",
    image: "/images/erasmus/franta.jpg",
    participants: 30,
    duration: "2 săptămâni",
    objectives: [
      "Dezvoltarea competențelor digitale",
      "Schimb intercultural",
      "Colaborare pe proiecte STEM",
    ],
  },
  {
    id: "2",
    title: "Patrimoniu Cultural European",
    country: "Italia",
    flag: "🇮🇹",
    description: "Proiect de colaborare axat pe conservarea patrimoniului cultural prin mijloace digitale și artistice.",
    year: "2024-2025",
    image: "/images/erasmus/italia.jpg",
    participants: 25,
    duration: "10 zile",
    objectives: [
      "Conservarea patrimoniului",
      "Educație artistică",
      "Dialog intercultural",
    ],
  },
];