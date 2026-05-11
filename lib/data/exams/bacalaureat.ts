export interface BacInfo {
  title: string;
  description: string;
  subjects: {
    mandatory: string[];
    profile: {
      real: string[];
      uman: string[];
    };
    optional: string[];
  };
  schedule: {
    date: string;
    subject: string;
    type: string;
  }[];
}

export const bacalaureatInfo: BacInfo = {
  title: "Bacalaureat 2026",
  description: "Informații complete despre examenul de Bacalaureat, structura probelor și calendarul sesiunii iunie-iulie 2026.",
  subjects: {
    mandatory: ["Limba și literatura română", "Limba maternă (dacă este cazul)"],
    profile: {
      real: ["Matematică"],
      uman: ["Istorie"],
    },
    optional: ["Biologie", "Chimie", "Fizică", "Informatică", "Geografie", "Logică", "Sociologie", "Economie"],
  },
  schedule: [
    { date: "22 Iunie 2026", subject: "Limba și literatura română", type: "Scris" },
    { date: "24 Iunie 2026", subject: "Proba obligatorie a profilului", type: "Scris" },
    { date: "26 Iunie 2026", subject: "Proba la alegere", type: "Scris" },
  ],
};