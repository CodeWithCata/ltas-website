import type { NewsItem } from "@/lib/data/home/news";

export const allNewsArticles: NewsItem[] = [
  // Same 3 from home/news.ts plus more...
  {
    id: "4",
    slug: "performanta-exceptionala-la-bacalaureat-2025",
    title: "Performanță excepțională la Bacalaureat 2025",
    excerpt: "Liceul nostru a obținut o rată de promovare de 98% la sesiunea iunie-iulie a Bacalaureatului 2025, una dintre cele mai ridicate din județ.",
    category: "Performanță",
    date: "2025-07-10",
    image: "/images/news/bac-2025.jpg",
  },
  {
    id: "5",
    slug: "parteneriat-cu-universitatea-ovidius",
    title: "Parteneriat strategic cu Universitatea Ovidius din Constanța",
    excerpt: "Am semnat un parteneriat care oferă elevilor noștri acces la cursuri, laboratoare și evenimente academice ale universității.",
    category: "Anunțuri",
    date: "2025-03-05",
    image: "/images/news/parteneriat-ovidius.jpg",
  },
];