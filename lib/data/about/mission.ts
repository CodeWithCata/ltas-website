export interface MissionVision {
  mission: {
    title: string;
    content: string;
    points: string[];
  };
  vision: {
    title: string;
    content: string;
    points: string[];
  };
}

export const missionVision: MissionVision = {
  mission: {
    title: "Misiunea noastră",
    content:
      "Să oferim o educație de excelență, într-un mediu incluziv și stimulativ, care să formeze tineri pregătiți pentru provocările viitorului.",
    points: [
      "Educație centrată pe elev și nevoile sale de dezvoltare",
      "Promovarea gândirii critice și a creativității",
      "Integrarea tehnologiei în procesul de predare-învățare",
      "Dezvoltarea abilităților sociale și a valorilor morale",
      "Parteneriate active cu comunitatea și mediul academic",
    ],
  },
  vision: {
    title: "Viziunea noastră",
    content:
      "Să devenim un reper național în educația preuniversitară, recunoscut pentru inovație, performanță și formare de caractere.",
    points: [
      "Lider în inovație educațională la nivel regional",
      "Rată de promovare BAC de peste 99% în următorii 5 ani",
      "Parteneriate internaționale extinse cu școli de prestigiu",
      "Infrastructură digitală de ultimă generație",
      "Comunitate școlară unită și implicată activ",
    ],
  },
};