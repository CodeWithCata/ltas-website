export interface AdmissionQuickInfo {
  period: string;
  availableSpots: number;
  specializations: string[];
  requirements: string[];
}

export const admissionQuickInfo: AdmissionQuickInfo = {
  period: "15 Mai - 15 Iulie 2026",
  availableSpots: 150,
  specializations: [
    "Matematică-Informatică (30 locuri)",
    "Științe ale Naturii (30 locuri)",
    "Filologie (30 locuri)",
    "Științe Sociale (30 locuri)",
    "Bilingv Engleză (30 locuri)",
  ],
  requirements: [
    "Media generală minimă 8.00 la Evaluarea Națională",
    "Medie admitere calculată: 50% EN + 50% media gimnazială",
    "Dosar complet cu documentele specificate",
  ],
};