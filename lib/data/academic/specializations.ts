export interface Specialization {
  id: string;
  title: string;
  profile: "Real" | "Uman";
  description: string;
  duration: string;
  subjects: {
    core: string[];
    optional: string[];
  };
  careerPaths: string[];
  stats: {
    bacPassRate: string;
    universityAdmission: string;
  };
}

export const specializations: Specialization[] = [
  {
    id: "mate-info",
    title: "Matematică-Informatică",
    profile: "Real",
    description:
      "Cea mai căutată specializare a liceului, oferind o pregătire solidă în matematică și informatică. Elevii dezvoltă abilități de programare, gândire algoritmică și rezolvare de probleme.",
    duration: "4 ani",
    subjects: {
      core: ["Matematică (5h/săpt)", "Informatică (4h/săpt)", "Fizică (3h/săpt)"],
      optional: ["Programare C++", "Inteligență Artificială", "Dezvoltare Web"],
    },
    careerPaths: [
      "Inginerie software",
      "Știința datelor",
      "Cercetare științifică",
      "Inteligență artificială",
    ],
    stats: {
      bacPassRate: "100%",
      universityAdmission: "95%",
    },
  },
  {
    id: "stiinte-naturii",
    title: "Științe ale Naturii",
    profile: "Real",
    description:
      "Pregătire aprofundată în biologie, chimie și fizică. Ideală pentru elevii care doresc să urmeze o carieră în medicină, farmacie sau cercetare științifică.",
    duration: "4 ani",
    subjects: {
      core: ["Biologie (5h/săpt)", "Chimie (4h/săpt)", "Fizică (3h/săpt)"],
      optional: ["Anatomie", "Biochimie", "Genetică"],
    },
    careerPaths: [
      "Medicină",
      "Farmacie",
      "Cercetare biomedicală",
      "Științe ale mediului",
    ],
    stats: {
      bacPassRate: "100%",
      universityAdmission: "92%",
    },
  },
  {
    id: "filologie",
    title: "Filologie",
    profile: "Uman",
    description:
      "Dezvoltă competențe avansate de comunicare, analiză și interpretare a textelor literare și non-literare. Pregătește pentru cariere în jurnalism, drept și comunicare.",
    duration: "4 ani",
    subjects: {
      core: ["Limba Română (5h/săpt)", "Engleză (4h/săpt)", "Franceză (3h/săpt)"],
      optional: ["Latină", "Jurnalism", "Literatură Universală"],
    },
    careerPaths: ["Drept", "Jurnalism", "Relații publice", "Traducere"],
    stats: {
      bacPassRate: "98%",
      universityAdmission: "88%",
    },
  },

];