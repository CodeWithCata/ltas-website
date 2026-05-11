export interface Facility {
  id: string;
  title: string;
  description: string;
  image: string;
  features: string[];
}

export const schoolFacilities: Facility[] = [
  {
    id: "1",
    title: "Laborator de Informatică",
    description:
      "Laborator modern dotat cu 30 de stații de lucru, software educațional licențiat și tablă interactivă.",
    image: "/liceuSala.jpg",
    features: [
      "30 de calculatoare performante",
      "Tablă interactivă SMART Board",
      "Software educațional licențiat",
      "Conexiune internet de mare viteză",
    ],
  },
  {
    id: "2",
    title: "Laborator de Chimie",
    description:
      "Spațiu dedicat experimentelor științifice, echipat conform standardelor de siguranță și dotat cu materiale moderne.",
    image: "/liceuSala.jpg",
    features: [
      "Echipamente de laborator moderne",
      "Materiale și reactivi pentru experimente",
      "Sisteme de ventilație și siguranță",
      "Spațiu pentru lucru individual și în echipă",
    ],
  },
  {
    id: "3",
    title: "Bibliotecă",
    description:
      "Bibliotecă cu peste 15.000 de volume, sală de lectură și acces la baze de date academice online.",
    image: "/liceuSala.jpg",
    features: [
      "Peste 15.000 de volume",
      "Sală de lectură cu 50 de locuri",
      "Acces la baze de date online",
      "Zonă multimedia",
    ],
  },
  {
    id: "4",
    title: "Sală de Sport",
    description:
      "Sală de sport multifuncțională pentru competiții și activități fizice, cu vestiare moderne și tribună.",
    image: "/liceuSala.jpg",
    features: [
      "Teren multisport",
      "Tribună cu 200 de locuri",
      "Vestiare moderne",
      "Echipamente sportive variate",
    ],
  },
];