import { Course } from './types';

export const ALL_COURSES: Course[] = [
  // חובה פרוייקט גמר ללא התמחות
  { id: '313.4546', name: 'מבוא למדעי הלמידה וללמידה שיתופית מוגברת טכנולוגיה', lecturer: 'פרופ\' לורי רובל', type: 'סמינר', credits: 4, format: 'פנים מול פנים', day: 'רביעי', startTime: '08:30', endTime: '11:45', year: 'א', semester: 'א', classification: 'חובה', sourceTable: 'hova-project-no-internship' },
  { id: '313.4051', name: 'מחקר עיצוב ב: שאלת מחקר, בניית כלים', lecturer: 'פרופ\' יעל קלי', type: 'שיעור', credits: 2, format: 'פנים מול פנים', day: 'רביעי', startTime: '10:15', endTime: '11:45', year: 'ב', semester: 'א', classification: 'חובה', sourceTable: 'hova-project-no-internship', category: 'methodology' },
  { id: '313.4507', name: 'מבוא לבינה מלאכותית בחינוך א', lecturer: 'ד"ר יותם הוד', type: 'שיעור', credits: 0, format: 'פנים מול פנים', day: 'רביעי', startTime: '16:15', endTime: '17:45', year: 'א', semester: 'א', classification: 'חובה', sourceTable: 'hova-project-no-internship' },
  { id: '313.4507-B', name: 'מבוא לבינה מלאכותית בחינוך א - שנה ב', lecturer: 'ד"ר יותם הוד', type: 'שיעור', credits: 1, format: 'פנים מול פנים', day: 'רביעי', startTime: '16:15', endTime: '17:45', year: 'ב', semester: 'א', classification: 'חובה', sourceTable: 'hova-project-no-internship' },
  { id: '313.4508', name: 'יישום טכנולוגיות חינוכיות בשטח א', lecturer: 'ד"ר יותם הוד', type: 'שיעור', credits: 0, format: 'פנים מול פנים', day: 'רביעי', startTime: '16:15', endTime: '17:45', year: 'א', semester: 'ב', classification: 'חובה', sourceTable: 'hova-project-no-internship' },
  { id: '313.4508-B', name: 'יישום טכנולוגיות חינוכיות בשטח א - שנה ב', lecturer: 'ד"ר יותם הוד', type: 'שיעור', credits: 1, format: 'פנים מול פנים', day: 'רביעי', startTime: '16:15', endTime: '17:45', year: 'ב', semester: 'ב', classification: 'חובה', sourceTable: 'hova-project-no-internship' },
  { id: '313.405', name: 'מחקר עיצוב א\': עיצוב ופיתוח למידה שיתופית מוגברת טכנולוגיה', lecturer: 'פרופ\' יעל קלי', type: 'שיעור', credits: 4, format: 'פנים מול פנים', day: 'רביעי', startTime: '08:30', endTime: '11:45', year: 'א', semester: 'ב', classification: 'חובה', sourceTable: 'hova-project-no-internship', category: 'methodology' },
  { id: '313.4052', name: 'מחקר עיצוב ג: ניתוח נתונים, הסקת מסקנות', lecturer: 'פרופ\' יעל קלי', type: 'שיעור', credits: 2, format: 'פנים מול פנים', day: 'רביעי', startTime: '10:15', endTime: '11:45', year: 'ב', semester: 'ב', classification: 'חובה', sourceTable: 'hova-project-no-internship', category: 'methodology' },

  // חובה תזה ללא התמחות
  { id: '313.4546-t', name: 'מבוא למדעי הלמידה וללמידה שיתופית מוגברת טכנולוגיה', lecturer: 'פרופ\' לורי רובל', type: 'סמינר', credits: 4, format: 'פנים מול פנים', day: 'רביעי', startTime: '08:30', endTime: '11:45', year: 'א', semester: 'א', classification: 'חובה', sourceTable: 'hova-thesis-no-internship' },
  { id: '313.4507-t', name: 'מבוא לבינה מלאכותית בחינוך א', lecturer: 'ד"ר יותם הוד', type: 'שיעור', credits: 0, format: 'פנים מול פנים', day: 'רביעי', startTime: '16:15', endTime: '17:45', year: 'א', semester: 'א', classification: 'חובה', sourceTable: 'hova-thesis-no-internship' },
  { id: '313.4508-t', name: 'יישום טכנולוגיות חינוכיות בשטח א', lecturer: 'ד"ר יותם הוד', type: 'שיעור', credits: 0, format: 'פנים מול פנים', day: 'רביעי', startTime: '16:15', endTime: '17:45', year: 'א', semester: 'ב', classification: 'חובה', sourceTable: 'hova-thesis-no-internship' },
  { id: '318.464-A-t', name: 'מחקר איכותני בחינוך', lecturer: 'ד"ר חדווה אייל', type: 'שיעור', credits: 2, format: 'א-סינכרוני', day: '', startTime: '', endTime: '', year: 'א', semester: 'א', classification: 'חובה', sourceTable: 'hova-thesis-no-internship', category: 'methodology' },
  { id: '313.4006-A-t', name: 'שיטות כמותיות במחקר תזה בחינוך', lecturer: 'פרופ\' לינור הדר', type: 'שיעור', credits: 4, format: 'היברידי', day: 'רביעי', startTime: '16:15', endTime: '17:45', year: 'א', semester: 'ב', classification: 'חובה', sourceTable: 'hova-thesis-no-internship', category: 'methodology' },
  { id: '318.464', name: 'מחקר איכותני בחינוך', lecturer: 'ד"ר חדווה אייל', type: 'שיעור', credits: 2, format: 'א-סינכרוני', day: '', startTime: '', endTime: '', year: 'ב', semester: 'א', classification: 'חובה', sourceTable: 'hova-thesis-no-internship', category: 'methodology' },
  { id: '313.4507-B-t', name: 'מבוא לבינה מלאכותית בחינוך א - שנה ב', lecturer: 'ד"ר יותם הוד', type: 'שיעור', credits: 1, format: 'פנים מול פנים', day: 'רביעי', startTime: '16:15', endTime: '17:45', year: 'ב', semester: 'א', classification: 'חובה', sourceTable: 'hova-thesis-no-internship' },
  { id: '313.4508-B-t', name: 'יישום טכנולוגיות חינוכיות בשטח א - שנה ב', lecturer: 'ד"ר יותם הוד', type: 'שיעור', credits: 1, format: 'פנים מול פנים', day: 'רביעי', startTime: '16:15', endTime: '17:45', year: 'ב', semester: 'ב', classification: 'חובה', sourceTable: 'hova-thesis-no-internship' },
  { id: '313.4006', name: 'שיטות כמותיות במחקר תזה בחינוך', lecturer: 'פרופ\' לינור הדר', type: 'שיעור', credits: 4, format: 'היברידי', day: 'רביעי', startTime: '16:15', endTime: '17:45', year: 'ב', semester: 'ב', classification: 'חובה', sourceTable: 'hova-thesis-no-internship', category: 'methodology' },

  // חובה פרוייקט גמר עם התמחות ותוכנית אישית
  { id: '313.4546-pi', name: 'מבוא למדעי הלמידה וללמידה שיתופית מוגברת טכנולוגיה', lecturer: 'פרופ\' לורי רובל', type: 'סמינר', credits: 4, format: 'פנים מול פנים', day: 'רביעי', startTime: '08:30', endTime: '11:45', year: 'א', semester: 'א', classification: 'חובה', sourceTable: 'hova-project-internship-personal' },
  { id: '318.464-pi', name: 'מחקר איכותני בחינוך', lecturer: 'ד"ר חדווה אייל', type: 'שיעור', credits: 2, format: 'א-סינכרוני', day: '', startTime: '', endTime: '', year: 'א', semester: 'א', classification: 'חובה', sourceTable: 'hova-project-internship-personal', category: 'methodology' },
  { id: '313.4507-pi', name: 'מבוא לבינה מלאכותית בחינוך א', lecturer: 'ד"ר יותם הוד', type: 'שיעור', credits: 0, format: 'פנים מול פנים', day: 'רביעי', startTime: '16:15', endTime: '17:45', year: 'א', semester: 'א', classification: 'חובה', sourceTable: 'hova-project-internship-personal' },
  { id: 'entrepreneurship-1', name: 'ניהול פרויקטים בעולם היזמות', lecturer: 'אליק אלמוג', type: 'שיעור', credits: 2, format: 'פנים מול פנים', day: 'רביעי', startTime: '18:15', endTime: '19:45', year: 'א', semester: 'א', classification: 'חובה', sourceTable: 'hova-project-internship-personal', category: 'entrepreneurship' },
  { id: '313.4508-pi', name: 'יישום טכנולוגיות חינוכיות בשטח א', lecturer: 'ד"ר יותם הוד', type: 'שיעור', credits: 0, format: 'פנים מול פנים', day: 'רביעי', startTime: '16:15', endTime: '17:45', year: 'א', semester: 'ב', classification: 'חובה', sourceTable: 'hova-project-internship-personal' },
  { id: '313.405-pi', name: 'מחקר עיצוב א\': עיצוב ופיתוח למידה שיתופית מוגברת טכנולוגיה', lecturer: 'פרופ\' יעל קלי', type: 'שיעור', credits: 4, format: 'פנים מול פנים', day: 'רביעי', startTime: '08:30', endTime: '11:45', year: 'א', semester: 'ב', classification: 'חובה', sourceTable: 'hova-project-internship-personal', category: 'methodology' },
  { id: 'entrepreneurship-2', name: 'יזמות וחדשנות', lecturer: '', type: 'שיעור', credits: 4, format: 'פנים מול פנים', day: 'רביעי', startTime: '16:15', endTime: '19:45', year: 'א', semester: 'ב', classification: 'חובה', sourceTable: 'hova-project-internship-personal', category: 'entrepreneurship' },

  // בחירה תזה + בחירה פרוייקט גמר ופרוייקט עם התמחות (shared)
  { id: '313.4558', name: 'אוריינות מידע דיגיטלית בעידן של חדשות כזב ובינה מלאכותית', lecturer: 'פרופ\' שרית ברזלי', type: 'סמינר', credits: 4, format: 'פנים מול פנים', day: 'רביעי', startTime: '12:15', endTime: '15:45', year: 'א', semester: 'א', classification: 'בחירה', sourceTable: 'bhira-all', category: 'seminar' },
  { id: '313.4561', name: 'מדע אזרחי - פריצת גבולות בין בית הספר והחברה', lecturer: 'פרופ\' יעל קלי', type: 'סמינר', credits: 4, format: 'פנים מול פנים', day: 'רביעי', startTime: '12:15', endTime: '15:45', year: 'א', semester: 'א', classification: 'בחירה', sourceTable: 'bhira-all', category: 'seminar' },
  { id: '313.4567', name: 'חינוך ותרבויות הסייבר', lecturer: 'פרופ\' אורן גולן', type: 'סמינר', credits: 4, format: 'פנים מול פנים', day: 'רביעי', startTime: '12:15', endTime: '15:45', year: 'א', semester: 'א', classification: 'בחירה', sourceTable: 'bhira-all', category: 'seminar' },
  { id: '313.4542', name: 'פיתוח חשיבה מיחשובית', lecturer: 'פרופ\' שרונה ט. לוי', type: 'סמינר', credits: 4, format: 'פנים מול פנים', day: 'רביעי', startTime: '12:15', endTime: '15:45', year: 'א', semester: 'א', classification: 'בחירה', sourceTable: 'bhira-all', category: 'seminar' },
  { id: '313.3321', name: 'Learning in a Changing Society', lecturer: 'פרופ\' אדר בן אליהו', type: 'שיעור', credits: 2, format: 'א-סינכרוני', day: '', startTime: '', endTime: '', year: 'א', semester: 'א', classification: 'בחירה', sourceTable: 'bhira-all' },
  { id: '316.4078', name: 'נעורים בעידן הדיגיטלי', lecturer: 'פרופ\' אורן גולן', type: 'שיעור', credits: 4, format: 'א-סינכרוני', day: '', startTime: '', endTime: '', year: 'א', semester: 'א', classification: 'בחירה', sourceTable: 'bhira-all' },
  { id: '313.4612', name: 'תאוריה ומעשה בלמידת מייקרים', lecturer: 'ד"ר יותם הוד ויובל', type: 'סמינר', credits: 4, format: 'פנים מול פנים', day: 'רביעי', startTime: '12:15', endTime: '15:45', year: 'ב', semester: 'ב', classification: 'בחירה', sourceTable: 'bhira-all', category: 'seminar' },
  { id: '313.4601', name: 'למידה עם מודלים ממוחשבים', lecturer: 'פרופ\' שרונה ט. לוי', type: 'סמינר', credits: 4, format: 'פנים מול פנים', day: 'רביעי', startTime: '12:15', endTime: '15:45', year: 'ב', semester: 'ב', classification: 'בחירה', sourceTable: 'bhira-all', category: 'seminar' },
  { id: '316.4127', name: 'ידע וחינוך בלתי פורמלי בעידן הדיגיטלי', lecturer: 'פרופ\' אורן גולן', type: 'סמינר', credits: 4, format: 'פנים מול פנים', day: 'רביעי', startTime: '12:15', endTime: '15:45', year: 'ב', semester: 'ב', classification: 'בחירה', sourceTable: 'bhira-all', category: 'seminar' },
  
  // בחירה - רק לפרוייקט עם התמחות
  { id: '313.4004', name: 'סטטיסטיקה לתואר שני', lecturer: 'פרופ\' אדר בן אליהו', type: 'שיעור', credits: 2, format: 'א-סינכרוני', day: '', startTime: '', endTime: '', year: 'א', semester: 'א', classification: 'בחירה', sourceTable: 'bhira-project-internship-only', category: 'methodology' },

  // בחירה תכנית אישית - Summer courses for personal plan
  { id: '317.4075', name: 'מידול מתמטי', lecturer: 'ד"ר מיכל דביר', type: 'שיעור', credits: 4, format: 'א-סינכרוני', day: '', startTime: '', endTime: '', year: 'קיץ', semester: 'קיץ', classification: 'בחירה', sourceTable: 'bhira-personal-plan-only'},
  { id: '313.4421', name: 'מגדר ושיוויון', lecturer: 'פרופ\' לורי רובל', type: 'שיעור', credits: 4, format: 'א-סינכרוני', day: '', startTime: '', endTime: '', year: 'קיץ', semester: 'קיץ', classification: 'בחירה', sourceTable: 'bhira-personal-plan-only'},
  { id: '313.4004-personal', name: 'סטטיסטיקה לתואר שני', lecturer: 'פרופ\' אדר בן אליהו', type: 'שיעור', credits: 2, format: 'א-סינכרוני', day: '', startTime: '', endTime: '', year: 'א', semester: 'א', classification: 'בחירה', sourceTable: 'bhira-personal-plan-only', category: 'methodology' },
];

export const TRACK_NAMES: { [key: string]: string } = {
  Thesis: 'מסלול תזה',
  Project: 'מסלול פרויקט גמר',
  ProjectWithInternship: 'מסלול פרויקט גמר עם התמחות ביזמות וחדשנות',
  PersonalPlan: 'מסלול תכנית אישית',
};

export const YEAR_NAMES: { [key: string]: string } = {
  A: 'שנה א\'',
  B: 'שנה ב\'',
};

export const SEMESTER_NAMES: { [key: string]: string } = {
  A: 'סמסטר א\'',
  B: 'סמסטר ב\'',
  Summer: 'סמסטר קיץ',
}

export const COURSE_COLORS: { [key: string]: { bg: string, border: string, text: string } } = {
  mandatory: { bg: 'bg-blue-100', border: 'border-blue-300', text: 'text-blue-800' },
  seminar: { bg: 'bg-green-100', border: 'border-green-300', text: 'text-green-800' },
  async: { bg: 'bg-red-100', border: 'border-red-300', text: 'text-red-800' },
  methodology: { bg: 'bg-yellow-100', border: 'border-yellow-300', text: 'text-yellow-800' },
  entrepreneurship: { bg: 'bg-orange-100', border: 'border-orange-300', text: 'text-orange-800' },
  default: { bg: 'bg-gray-100', border: 'border-gray-300', text: 'text-gray-800' },
};

export const TIME_SLOTS = [
  "08:00", "09:00", "10:00", "11:00", "12:00", "13:00",
  "14:00", "15:00", "16:00", "17:00", "18:00", "19:00", "20:00"
];