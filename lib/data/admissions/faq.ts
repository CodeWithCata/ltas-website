export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export const faqItems: FAQItem[] = [
  {
    id: "1",
    question: "Care este media minimă pentru admitere?",
    answer: "Media minimă pentru admitere este 8.00, calculată ca medie ponderată între media de la Evaluarea Națională (50%) și media generală a claselor V-VIII (50%). Pentru specializările populare, media de intrare poate fi mai mare.",
  },
  {
    id: "2",
    question: "Se organizează probe suplimentare?",
    answer: "Nu. Admiterea se face exclusiv pe baza mediei calculate, fără probe suplimentare. Excepție fac elevii care aplică pentru locuri speciale (olimpici, sportivi de performanță).",
  },
  {
    id: "3",
    question: "Câte locuri sunt disponibile?",
    answer: "În fiecare an școlar sunt disponibile 150 de locuri, câte 30 pentru fiecare dintre cele 5 specializări. Numărul de locuri poate varia ușor în funcție de aprobările inspectoratului.",
  },
  {
    id: "4",
    question: "Când se depun dosarele?",
    answer: "Dosarele se depun în perioada 15 Mai - 30 Iunie 2026, la secretariatul liceului. Programul de depunere este Luni-Vineri, 08:00-16:00.",
  },
  {
    id: "5",
    question: "Există taxă de școlarizare?",
    answer: "Nu. Liceul Teoretic Anghel Saligny este o instituție publică de învățământ, iar școlarizarea este gratuită pentru toți elevii admiși.",
  },
];