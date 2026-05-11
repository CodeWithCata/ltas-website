export interface Leader {
  id: string;
  name: string;
  role: string;
  bio: string;
  image: string;
  email?: string;
  subjects?: string[];
}

export const leadershipTeam: Leader[] = [
  {
    id: "1",
    name: "Prof. Dr. Elena Marinescu",
    role: "Director",
    bio: "Profesor de matematică cu o experiență de peste 25 de ani în învățământ. Doctor în Științe ale Educației, a condus liceul spre excelență în ultimii 8 ani.",
    image: "/images/leadership/director.jpg",
    email: "director@liceulanghelsaligny.ro",
  },
  {
    id: "2",
    name: "Prof. Adrian Popa",
    role: "Director Adjunct",
    bio: "Profesor de fizică cu peste 15 ani de experiență. Coordonează proiectele Erasmus+ și parteneriatele internaționale ale liceului.",
    image: "/images/leadership/director-adjunct.jpg",
    email: "adjunct@liceulanghelsaligny.ro",
  },
  {
    id: "3",
    name: "Prof. Mihaela Ionescu",
    role: "Coordonator Educațional",
    bio: "Profesor de limba și literatura română. Responsabilă cu curriculumul, planificarea academică și programele de dezvoltare profesională.",
    image: "/images/leadership/coordonator-educational.jpg",
    email: "coordonator@liceulanghelsaligny.ro",
  },
  {
    id: "4",
    name: "Prof. Cristian Dumitrescu",
    role: "Coordonator Proiecte",
    bio: "Profesor de informatică, coordonează activitățile extracurriculare, proiectele europene și parteneriatele cu mediul privat.",
    image: "/images/leadership/coordonator-proiecte.jpg",
    email: "proiecte@liceulanghelsaligny.ro",
  },
];