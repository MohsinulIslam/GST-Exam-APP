
export interface Phase {
  startDay: number;
  endDay: number;
  pagesPerDay: number;
  title: string;
}

export interface DayData {
  day: number;
  date: Date;
  content: string;
  startPage: number;
  endPage: number;
  pagesThisDay: number;
  phaseTitle: string;
}

export interface ProgressState {
  [key: number]: boolean;
}
