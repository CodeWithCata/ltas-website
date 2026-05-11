export interface ExamResults {
  year: number;
  passRate: string;
  topScore: string;
  averageScore: string;
  highlights: string[];
}

export const bacResults: ExamResults[] = [
  {
    year: 2025,
    passRate: "98%",
    topScore: "9.85",
    averageScore: "8.75",
    highlights: [
      "5 elevi cu media peste 9.50",
      "Toți elevii de la Matematică-Informatică au promovat",
    ],
  },
  {
    year: 2024,
    passRate: "97%",
    topScore: "9.70",
    averageScore: "8.60",
    highlights: [
      "3 elevi cu media peste 9.50",
      "Cea mai mare rată de promovare din județ",
    ],
  },
];