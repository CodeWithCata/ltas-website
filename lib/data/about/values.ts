export interface Value {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export const schoolValues: Value[] = [
  {
    id: "excellence",
    title: "Excelență",
    description:
      "Ne străduim să atingem cele mai înalte standarde în tot ceea ce facem, de la performanța academică la dezvoltarea personală.",
    icon: "Trophy",
  },
  {
    id: "integrity",
    title: "Integritate",
    description:
      "Cultivăm onestitatea, corectitudinea și responsabilitatea ca fundamente ale caracterului fiecărui elev.",
    icon: "Shield",
  },
  {
    id: "respect",
    title: "Respect",
    description:
      "Încurajăm respectul reciproc, toleranța și aprecierea diversității în comunitatea noastră școlară.",
    icon: "Heart",
  },
  {
    id: "innovation",
    title: "Inovație",
    description:
      "Îmbrățișăm schimbarea și căutăm constant metode noi și creative de a preda și de a învăța.",
    icon: "Lightbulb",
  },
  {
    id: "community",
    title: "Comunitate",
    description:
      "Construim o comunitate puternică în care fiecare membru se simte susținut, valorizat și motivat să contribuie.",
    icon: "Users",
  },
  {
    id: "perseverance",
    title: "Perseverență",
    description:
      "Îi învățăm pe elevi să nu renunțe în fața dificultăților, să fie rezilienți și să își urmeze obiectivele cu determinare.",
    icon: "Target",
  },
];