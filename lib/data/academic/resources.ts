export interface Resource {
  id: string;
  title: string;
  description: string;
  type: "PDF" | "Link" | "Video" | "Document";
  category: string;
  url: string;
  size?: string;
}

export const studentResources: Resource[] = [
  {
    id: "1",
    title: "Programa școlară Matematică 2025-2026",
    description: "Programa completă pentru clasele IX-XII, specializarea Matematică-Informatică.",
    type: "PDF",
    category: "Curriculum",
    url: "/resources/programa-matematica-2026.pdf",
    size: "2.4 MB",
  },
  {
    id: "2",
    title: "Ghid de pregătire BAC Limba Română",
    description: "Ghid complet cu subiecte, structuri și sfaturi pentru examenul de Bacalaureat.",
    type: "PDF",
    category: "BAC",
    url: "/resources/ghid-bac-romana.pdf",
    size: "5.1 MB",
  },
  {
    id: "3",
    title: "Platforma Educațională Online",
    description: "Acces la platforma de învățare online a liceului cu resurse și teste interactive.",
    type: "Link",
    category: "Digital",
    url: "https://edu.liceulanghelsaligny.ro",
  },
  {
    id: "4",
    title: "Curs video: Algoritmi fundamentali",
    description: "Serie de tutoriale video despre structuri de date și algoritmi pentru informatică.",
    type: "Video",
    category: "Informatică",
    url: "/resources/video-algoritmi",
  },
];