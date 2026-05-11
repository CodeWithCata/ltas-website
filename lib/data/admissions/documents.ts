export interface RequiredDocument {
  id: string;
  name: string;
  description: string;
  required: boolean;
  format: string;
}

export const requiredDocuments: RequiredDocument[] = [
  {
    id: "1",
    name: "Cerere de înscriere",
    description: "Formular tip completat și semnat de părinte/tutore.",
    required: true,
    format: "PDF / Fizic",
  },
  {
    id: "2",
    name: "Certificat de naștere",
    description: "Copie legalizată a certificatului de naștere al candidatului.",
    required: true,
    format: "Copie legalizată",
  },
  {
    id: "3",
    name: "Foaia matricolă",
    description: "Foaia matricolă din clasele V-VIII cu mediile anuale.",
    required: true,
    format: "Original",
  },
  {
    id: "4",
    name: "Fișa medicală",
    description: "Adeverință medicală tip pentru înscrierea la liceu.",
    required: true,
    format: "Original",
  },
  {
    id: "5",
    name: "Diplome și certificate",
    description: "Copii după diplomele de participare la concursuri/olimpiade (dacă există).",
    required: false,
    format: "Copie",
  },
];