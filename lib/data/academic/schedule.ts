export interface ScheduleDay {
  day: string;
  periods: {
    time: string;
    subject: string;
    teacher: string;
    room: string;
  }[];
}

export interface ClassSchedule {
  className: string;
  specialization: string;
  schedule: ScheduleDay[];
}

export const sampleSchedule: ClassSchedule = {
  className: "XII-A",
  specialization: "Matematică-Informatică",
  schedule: [
    {
      day: "Luni",
      periods: [
        { time: "08:00 - 08:50", subject: "Matematică", teacher: "Prof. Marinescu", room: "Sala 12" },
        { time: "09:00 - 09:50", subject: "Informatică", teacher: "Prof. Dumitrescu", room: "Lab Info 1" },
        { time: "10:00 - 10:50", subject: "Fizică", teacher: "Prof. Popa", room: "Lab Fizică" },
        { time: "11:10 - 12:00", subject: "Engleză", teacher: "Prof. Ionescu", room: "Sala 15" },
        { time: "12:10 - 13:00", subject: "Română", teacher: "Prof. Georgescu", room: "Sala 20" },
      ],
    },
    {
      day: "Marți",
      periods: [
        { time: "08:00 - 08:50", subject: "Matematică", teacher: "Prof. Marinescu", room: "Sala 12" },
        { time: "09:00 - 09:50", subject: "Informatică", teacher: "Prof. Dumitrescu", room: "Lab Info 1" },
        { time: "10:00 - 10:50", subject: "Biologie", teacher: "Prof. Stancu", room: "Lab Bio" },
        { time: "11:10 - 12:00", subject: "Franceză", teacher: "Prof. Popescu", room: "Sala 8" },
        { time: "12:10 - 13:00", subject: "Sport", teacher: "Prof. Rădulescu", room: "Sală Sport" },
      ],
    },
  ],
};