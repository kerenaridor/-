
export enum Track {
  Thesis = 'Thesis',
  Project = 'Project',
  ProjectWithInternship = 'ProjectWithInternship',
  PersonalPlan = 'PersonalPlan',
}

export enum Year {
  A = 'A',
  B = 'B',
}

export enum Semester {
  A = 'A',
  B = 'B',
  Summer = 'Summer',
}

export type Course = {
  id: string;
  name: string;
  lecturer: string;
  type: 'שיעור' | 'סמינר';
  credits: number;
  format: 'פנים מול פנים' | 'א-סינכרוני' | 'היברידי';
  day: 'רביעי' | '';
  startTime: string;
  endTime:string;
  year: 'א' | 'ב' | 'קיץ';
  semester: 'א' | 'ב' | 'קיץ';
  classification: 'חובה' | 'בחירה';
  sourceTable: string;
  category?: 'methodology' | 'entrepreneurship' | 'seminar';
};

export type Schedule = {
  [key in Semester]: Course[];
};
