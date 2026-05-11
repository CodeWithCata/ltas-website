export interface HistoryEvent {
  year: number;
  title: string;
  description: string;
  icon?: string;
}

export const historyTimeline: HistoryEvent[] = [
  {
    year: 1972,
    title: "Fondarea Liceului",
    description:
      "Liceul Teoretic Anghel Saligny a fost înființat în anul 1972, având ca misiune oferirea unei educații de calitate tinerilor din Cernavodă și localitățile învecinate.",
  },
  {
    year: 1985,
    title: "Introducerea profilului Matematică-Fizică",
    description:
      "Liceul își extinde oferta educațională prin introducerea profilului Matematică-Fizică, răspunzând cererii crescute pentru pregătire științifică.",
  },
  {
    year: 1995,
    title: "Adăugarea profilului Filologie",
    description:
      "Se deschide secția de Filologie, completând paleta de specializări și oferind elevilor pasionați de științe umaniste o pregătire adecvată.",
  },
  {
    year: 2004,
    title: "Primul proiect Erasmus",
    description:
      "Liceul participă la primul său proiect de colaborare internațională Erasmus, deschizând noi orizonturi pentru elevi și profesori.",
  },
  {
    year: 2010,
    title: "Renovare majoră a infrastructurii",
    description:
      "Se finalizează renovarea completă a clădirii principale, incluzând laboratoare moderne de informatică, chimie și fizică.",
  },
  {
    year: 2018,
    title: "Lansarea programului Bilingv Engleză",
    description:
      "Se inaugurează specializarea Bilingv Engleză, cu predare intensivă în limba engleză și parteneriate cu instituții internaționale.",
  },
  {
    year: 2023,
    title: "Certificare Școală Europeană",
    description:
      "Liceul obține titlul de Școală Europeană, recunoaștere a eforturilor constante de internaționalizare și excelență educațională.",
  },
  {
    year: 2026,
    title: "Lansarea platformei digitale",
    description:
      "Se implementează o platformă digitală modernă pentru resurse educaționale, facilitând accesul elevilor la materiale de studiu actualizate.",
  },
];