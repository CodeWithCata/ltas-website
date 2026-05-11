export interface PhotoAlbum {
  id: string;
  title: string;
  description: string;
  date: string;
  coverImage: string;
  images: {
    id: string;
    src: string;
    alt: string;
    width: number;
    height: number;
  }[];
}

export const photoAlbums: PhotoAlbum[] = [
  {
    id: "1",
    title: "Festivitatea de Absolvire 2025",
    description: "Momente emoționante de la festivitatea de absolvire a promoției 2025. Felicitări tuturor absolvenților!",
    date: "2025-06-15",
    coverImage: "/images/gallery/festivitate-2025/cover.jpg",
    images: [
      {
        id: "1-1",
        src: "/images/gallery/festivitate-2025/01.jpg",
        alt: "Absolvenți în robe",
        width: 1200,
        height: 800,
      },
      {
        id: "1-2",
        src: "/images/gallery/festivitate-2025/02.jpg",
        alt: "Discursul directorului",
        width: 800,
        height: 1000,
      },
      {
        id: "1-3",
        src: "/images/gallery/festivitate-2025/03.jpg",
        alt: "Șefii de promoție",
        width: 1200,
        height: 800,
      },
      {
        id: "1-4",
        src: "/images/gallery/festivitate-2025/04.jpg",
        alt: "Aruncarea tocilor",
        width: 1200,
        height: 900,
      },
      {
        id: "1-5",
        src: "/images/gallery/festivitate-2025/05.jpg",
        alt: "Profesori și absolvenți",
        width: 1000,
        height: 1200,
      },
      {
        id: "1-6",
        src: "/images/gallery/festivitate-2025/06.jpg",
        alt: "Diplome și flori",
        width: 800,
        height: 800,
      },
    ],
  },
  {
    id: "2",
    title: "Olimpiada Națională de Matematică 2025",
    description: "Elevii noștri au strălucit la etapa națională a Olimpiadei de Matematică. Imagini de la concurs și premiere.",
    date: "2025-04-20",
    coverImage: "/images/gallery/olimpiada-mate-2025/cover.jpg",
    images: [
      {
        id: "2-1",
        src: "/images/gallery/olimpiada-mate-2025/01.jpg",
        alt: "Echipa de matematică",
        width: 1200,
        height: 800,
      },
      {
        id: "2-2",
        src: "/images/gallery/olimpiada-mate-2025/02.jpg",
        alt: "Elev în timpul probei",
        width: 800,
        height: 1000,
      },
      {
        id: "2-3",
        src: "/images/gallery/olimpiada-mate-2025/03.jpg",
        alt: "Ceremonia de premiere",
        width: 1200,
        height: 800,
      },
      {
        id: "2-4",
        src: "/images/gallery/olimpiada-mate-2025/04.jpg",
        alt: "Medalii și diplome",
        width: 800,
        height: 800,
      },
      {
        id: "2-5",
        src: "/images/gallery/olimpiada-mate-2025/05.jpg",
        alt: "Profesorul coordonator cu elevii",
        width: 1200,
        height: 900,
      },
    ],
  },
  {
    id: "3",
    title: "Ziua Porților Deschise 2025",
    description: "Sute de vizitatori au descoperit facilitățile liceului nostru în cadrul Zilei Porților Deschise.",
    date: "2025-05-10",
    coverImage: "/images/gallery/porti-deschise-2025/cover.jpg",
    images: [
      {
        id: "3-1",
        src: "/images/gallery/porti-deschise-2025/01.jpg",
        alt: "Vizitatori în laboratorul de informatică",
        width: 1200,
        height: 800,
      },
      {
        id: "3-2",
        src: "/images/gallery/porti-deschise-2025/02.jpg",
        alt: "Atelier demonstrativ de chimie",
        width: 1000,
        height: 1200,
      },
      {
        id: "3-3",
        src: "/images/gallery/porti-deschise-2025/03.jpg",
        alt: "Părinți și copii în bibliotecă",
        width: 1200,
        height: 800,
      },
      {
        id: "3-4",
        src: "/images/gallery/porti-deschise-2025/04.jpg",
        alt: "Demonstrație de robotică",
        width: 1200,
        height: 900,
      },
      {
        id: "3-5",
        src: "/images/gallery/porti-deschise-2025/05.jpg",
        alt: "Vizitatori în sala de sport",
        width: 1200,
        height: 800,
      },
      {
        id: "3-6",
        src: "/images/gallery/porti-deschise-2025/06.jpg",
        alt: "Elevi ghizi",
        width: 800,
        height: 1000,
      },
    ],
  },
  {
    id: "4",
    title: "Excursie Tematică - Delta Dunării",
    description: "Elevii claselor a X-a au explorat Delta Dunării într-o excursie educativă despre biodiversitate și ecologie.",
    date: "2025-03-22",
    coverImage: "/images/gallery/delta-dunarii-2025/cover.jpg",
    images: [
      {
        id: "4-1",
        src: "/images/gallery/delta-dunarii-2025/01.jpg",
        alt: "Grupul de elevi pe malul apei",
        width: 1200,
        height: 800,
      },
      {
        id: "4-2",
        src: "/images/gallery/delta-dunarii-2025/02.jpg",
        alt: "Observare păsări",
        width: 1200,
        height: 900,
      },
      {
        id: "4-3",
        src: "/images/gallery/delta-dunarii-2025/03.jpg",
        alt: "Plimbare cu barca",
        width: 1000,
        height: 1200,
      },
      {
        id: "4-4",
        src: "/images/gallery/delta-dunarii-2025/04.jpg",
        alt: "Elevi luând notițe",
        width: 800,
        height: 1000,
      },
    ],
  },
];