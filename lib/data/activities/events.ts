export interface Event {
  id: string;
  title: string;
  date: string;
  time: string;
  location: string;
  description: string;
  image: string;
  category: "Cultural" | "Sportiv" | "Academic" | "Social";
}

export const upcomingEvents: Event[] = [
  {
    id: "1",
    title: "Ziua Porților Deschise",
    date: "2026-05-20",
    time: "10:00 - 14:00",
    location: "Liceul Teoretic Anghel Saligny",
    description: "Vizitatori pot explora facilitățile liceului, pot discuta cu profesorii și elevii și pot participa la ateliere demonstrative.",
    image: "/ziuaPortilor.jpg",
    category: "Social",
  },
  {
    id: "2",
    title: "Concurs de Programare",
    date: "2026-05-28",
    time: "09:00 - 15:00",
    location: "Laboratorul de Informatică",
    description: "Competiție internă de programare pentru elevii liceului. Premii pentru cei mai buni participanți.",
    image: "/ziuaPortilor.jpg",
    category: "Academic",
  },
];