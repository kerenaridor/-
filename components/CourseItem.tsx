import React from 'react';
import { Course } from '../types';
import { COURSE_COLORS } from '../constants';

interface CourseItemProps {
  course: Course;
  isDraggable: boolean;
  onDragStart?: () => void;
  onRemove?: () => void;
}

const getCourseColor = (course: Course) => {
    if (course.format === 'א-סינכרוני') return COURSE_COLORS.async;
    if (course.category) {
        if (course.category === 'seminar' || course.type === 'סמינר') return COURSE_COLORS.seminar;
        if (course.category === 'methodology') return COURSE_COLORS.methodology;
        if (course.category === 'entrepreneurship') return COURSE_COLORS.entrepreneurship;
    }
    if (course.classification === 'חובה') return COURSE_COLORS.mandatory;
    return COURSE_COLORS.default;
}

const CourseItem: React.FC<CourseItemProps> = ({ course, isDraggable, onDragStart, onRemove }) => {
  const colors = getCourseColor(course);
  const heightClass = isDraggable ? '' : 'h-full';

  return (
    <div
      draggable={isDraggable}
      onDragStart={onDragStart}
      className={`relative w-full ${heightClass} p-2 border-r-4 rounded-md shadow-sm text-xs transition-all ${colors.bg} ${colors.border} ${colors.text} ${isDraggable ? 'cursor-grab' : ''}`}
    >
      <div className={`flex flex-col ${heightClass} justify-between`}>
        <div>
          <p className="font-bold">{course.name}</p>
          <p className="text-gray-600">{course.lecturer}</p>
        </div>
        <div className="flex justify-between items-center text-[11px] mt-1">
          <span>{course.credits} שש"ס</span>
          <span>{course.type}</span>
          <span>{course.id}</span>
        </div>
      </div>
      {onRemove && (
          <button onClick={onRemove} className="absolute top-0 left-0 p-1 text-gray-500 hover:text-red-500 transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
      )}
    </div>
  );
};

export default CourseItem;