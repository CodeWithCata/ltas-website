export interface NationalEvaluationInfo {
  title: string;
  description: string;
  subjects: string[];
  schedule: {
    date: string;
    subject: string;
  }[];
}

export const nationalEvaluationInfo: NationalEvaluationInfo = {
  title: "Evaluarea Națională 2026",
  description: "Calendarul și structura Evaluării Naționale pentru absolvenții clasei a VIII-a.",
  subjects: ["Limba și literatura română", "Matematică"],
  schedule: [
    { date: "22 Iunie 2026", subject: "Limba și literatura română" },
    { date: "24 Iunie 2026", subject: "Matematică" },
  ],
};