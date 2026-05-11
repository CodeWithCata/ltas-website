export interface Olympiad {
  id: string;
  subject: string;
  level: string;
  date: string;
  location: string;
  students: number;
  achievements: string[];
}

export const olympiads: Olympiad[] = [
  {
    id: "1",
    subject: "Matematică",
    level: "Național",
    date: "Aprilie 2026",
    location: "București",
    students: 5,
    achievements: ["2 medalii aur", "3 medalii argint"],
  },
  {
    id: "2",
    subject: "Informatică",
    level: "Național",
    date: "Martie 2026",
    location: "Cluj-Napoca",
    students: 4,
    achievements: ["1 medalie aur", "2 medalii argint", "1 medalie bronz"],
  },
  {
    id: "3",
    subject: "Limba Română",
    level: "Județean",
    date: "Februarie 2026",
    location: "Constanța",
    students: 8,
    achievements: ["Premiul I", "2 Premii II", "Mențiuni"],
  },
];