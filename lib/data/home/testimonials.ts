export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  avatar?: string;
}

export const testimonials: Testimonial[] = [
  {
    id: "1",
    quote:
      "Liceul Anghel Saligny mi-a oferit fundația solidă de care aveam nevoie pentru a excela la facultate și în carieră. Profesorii dedicați și atmosfera de performanță m-au motivat să îmi depășesc limitele.",
    author: "Maria Popescu",
    role: "Absolventă 2019, Studentă Medicină UMF",
  },
  {
    id: "2",
    quote:
      "Ca părinte, am găsit la acest liceu exact ce îmi doream pentru copilul meu: disciplină, profesionalism și o comunitate care susține performanța. Rezultatele vorbesc de la sine.",
    author: "Andrei Ionescu",
    role: "Părinte",
  },
  {
    id: "3",
    quote:
      "Cei patru ani petrecuți aici au fost transformatori. Nu am învățat doar materii școlare, ci am descoperit ce înseamnă să fii parte dintr-o comunitate care valorizează cunoașterea și caracterul.",
    author: "Elena Dumitrescu",
    role: "Absolventă 2021, Studentă Politehnică",
  },
];