export interface AdmissionStep {
  id: string;
  step: number;
  title: string;
  date: string;
  description: string;
  icon: string;
}

export const admissionTimeline: AdmissionStep[] = [
  {
    id: "1",
    step: 1,
    title: "Depunerea dosarelor",
    date: "15 Mai - 30 Iunie 2026",
    description:
      "Completați și depuneți dosarul de înscriere la secretariatul liceului, împreună cu toate documentele necesare.",
    icon: "FileText",
  },
  {
    id: "2",
    step: 2,
    title: "Evaluarea Națională",
    date: "22-24 Iunie 2026",
    description:
      "Susținerea probelor scrise la Limba Română și Matematică, conform calendarului național.",
    icon: "PenTool",
  },
  {
    id: "3",
    step: 3,
    title: "Afișarea rezultatelor EN",
    date: "5 Iulie 2026",
    description:
      "Publicarea rezultatelor la Evaluarea Națională și depunerea contestațiilor.",
    icon: "BarChart3",
  },
  {
    id: "4",
    step: 4,
    title: "Repartizarea computerizată",
    date: "15 Iulie 2026",
    description:
      "Repartizarea candidaților pe locurile disponibile conform mediilor și opțiunilor exprimate.",
    icon: "Monitor",
  },
  {
    id: "5",
    step: 5,
    title: "Confirmarea locului",
    date: "16-20 Iulie 2026",
    description:
      "Confirmarea locului la secretariat și semnarea contractului educațional.",
    icon: "CheckCircle",
  },
];