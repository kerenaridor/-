import { useMemo } from 'react';
import { Track, Year, Course } from '../types';
import { ALL_COURSES } from '../constants';

export const useCourseData = (track: Track, year: Year) => {
  return useMemo(() => {
    const selectedYearChar = year === Year.A ? 'א' : 'ב';

    const mandatoryCourses = ALL_COURSES.filter(course => {
      if (course.classification !== 'חובה' || course.year !== selectedYearChar) {
        return false;
      }
      switch (track) {
        case Track.Project:
          return course.sourceTable === 'hova-project-no-internship';
        case Track.Thesis:
          return course.sourceTable === 'hova-thesis-no-internship';
        case Track.ProjectWithInternship:
        case Track.PersonalPlan:
           return course.sourceTable === 'hova-project-internship-personal';
        default:
          return false;
      }
    });

    const electiveCourses = ALL_COURSES.filter(course => {
      if (course.classification !== 'בחירה') {
        return false;
      }
      switch (track) {
        case Track.Thesis:
        case Track.Project:
          return course.sourceTable === 'bhira-all';
        case Track.ProjectWithInternship:
           return course.sourceTable === 'bhira-all' || course.sourceTable === 'bhira-project-internship-only';
        case Track.PersonalPlan:
            return course.sourceTable === 'bhira-all' || course.sourceTable === 'bhira-personal-plan-only'
        default:
          return false;
      }
    });

    return { mandatoryCourses, electiveCourses };
  }, [track, year]);
};