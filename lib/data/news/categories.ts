export interface NewsCategory {
  id: string;
  name: string;
  slug: string;
  count: number;
}

export const newsCategories: NewsCategory[] = [
  { id: "1", name: "Performanță", slug: "performanta", count: 12 },
  { id: "2", name: "Erasmus", slug: "erasmus", count: 8 },
  { id: "3", name: "Evenimente", slug: "evenimente", count: 15 },
  { id: "4", name: "Anunțuri", slug: "anunturi", count: 20 },
  { id: "5", name: "Admitere", slug: "admitere", count: 6 },
  { id: "6", name: "Examene", slug: "examene", count: 9 },
];