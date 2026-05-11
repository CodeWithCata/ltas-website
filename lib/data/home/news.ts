export interface NewsItem {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  image: string;
  featured?: boolean;
}

export const latestNews: NewsItem[] = [
  {
    id: "1",
    slug: "rezultate-exceptionale-la-olimpiada-nationala-de-matematica",
    title: "Rezultate excepționale la Olimpiada Națională de Matematică",
    excerpt:
      "Elevii noștri au obținut două medalii de aur și trei de argint la etapa națională a Olimpiadei de Matematică, confirmând tradiția de excelență a liceului.",
    category: "Performanță",
    date: "2026-04-28",
    image: "/olympiad.jpg",
    featured: true,
  }, {
    id: "4",
    slug: "rezultate-exceptionale-la-olimpiada-nationala-de-matematica",
    title: "Rezultate excepționale la Olimpiada Națională de Matematică",
    excerpt:
      "Elevii noștri au obținut două medalii de aur și trei de argint la etapa națională a Olimpiadei de Matematică, confirmând tradiția de excelență a liceului.",
    category: "Performanță",
    date: "2026-04-28",
    image: "/olympiad.jpg",
    featured: true,
  }, {
    id: "6",
    slug: "rezultate-exceptionale-la-olimpiada-nationala-de-matematica",
    title: "Rezultate excepționale la Olimpiada Națională de Matematică",
    excerpt:
      "Elevii noștri au obținut două medalii de aur și trei de argint la etapa națională a Olimpiadei de Matematică, confirmând tradiția de excelență a liceului.",
    category: "Performanță",
    date: "2026-04-28",
    image: "/olympiad.jpg",
    featured: true,
  }, {
    id: "9",
    slug: "rezultate-exceptionale-la-olimpiada-nationala-de-matematica",
    title: "Rezultate excepționale la Olimpiada Națională de Matematică",
    excerpt:
      "Elevii noștri au obținut două medalii de aur și trei de argint la etapa națională a Olimpiadei de Matematică, confirmând tradiția de excelență a liceului.",
    category: "Performanță",
    date: "2026-04-28",
    image: "/olympiad.jpg",
    featured: true,
  },
  {
    id: "2",
    slug: "proiect-erasmus-plus-mobilitati-in-franta",
    title: "Proiect Erasmus+ — Mobilități în Franța pentru 30 de elevi",
    excerpt:
      "Un nou proiect Erasmus+ oferă oportunitatea a 30 de elevi de a participa la un schimb de experiență în Lyon, Franța, pe tema educației digitale.",
    category: "Erasmus",
    date: "2026-04-15",
    image: "/olympiad.jpg",
  },
  {
    id: "3",
    slug: "inaugurare-laborator-informatica",
    title: "Inaugurarea noului laborator de Informatică",
    excerpt:
      "Am inaugurat un laborator de informatică dotat cu echipamente de ultimă generație, parte din proiectul de modernizare a infrastructurii educaționale.",
    category: "Evenimente",
    date: "2026-04-02",
    image: "/olympiad.jpg",
  },
];