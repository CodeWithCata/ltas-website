export interface Teacher {
  id: string;
  name: string;
  subjects: string[];
  image: string;
  email: string;
  bio: string;
  education: string;
  experience: string;
}

export const teachers: Teacher[] = [
  {
    id: "1",
    name: "Prof. Dr. Elena Marinescu",
    subjects: ["Matematică"],
    image: "/images/teachers/marinescu.jpg",
    email: "marinescu@liceulanghelsaligny.ro",
    bio: "Profesor de matematică cu doctorat în Științe ale Educației. Peste 25 de ani de experiență.",
    education: "Facultatea de Matematică, Universitatea București",
    experience: "25+ ani",
  },
  {
    id: "2",
    name: "Prof. Cristian Dumitrescu",
    subjects: ["Informatică", "TIC"],
    image: "/images/teachers/dumitrescu.jpg",
    email: "dumitrescu@liceulanghelsaligny.ro",
    bio: "Specialist în programare și algoritmică, coordonează clubul de robotică al liceului.",
    education: "Facultatea de Automatică și Calculatoare, UPB",
    experience: "15+ ani",
  },
  {
    id: "3",
    name: "Prof. Adriana Stancu",
    subjects: ["Biologie", "Anatomie"],
    image: "/images/teachers/stancu.jpg",
    email: "stancu@liceulanghelsaligny.ro",
    bio: "Biolog cu experiență în cercetare, pasionată de botanică și ecologie.",
    education: "Facultatea de Biologie, Universitatea București",
    experience: "18+ ani",
  },
  {
    id: "4",
    name: "Prof. Mihaela Ionescu",
    subjects: ["Limba Română", "Literatură"],
    image: "/images/teachers/ionescu.jpg",
    email: "ionescu@liceulanghelsaligny.ro",
    bio: "Coordonator educațional și profesor de limba română, pasionată de literatura clasică.",
    education: "Facultatea de Litere, Universitatea București",
    experience: "20+ ani",
  },
];