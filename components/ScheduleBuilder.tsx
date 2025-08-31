import React, { useState, useCallback, useMemo, useRef } from 'react';
import { Track, Year, Course, Semester, Schedule } from '../types';
import { TRACK_NAMES, YEAR_NAMES, TIME_SLOTS, SEMESTER_NAMES } from '../constants';
import { useCourseData } from '../hooks/useCourseData';
import CourseItem from './CourseItem';
import Modal from './Modal';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

interface ScheduleBuilderProps {
  track: Track;
  year: Year;
  onBack: () => void;
}

const timeToMinutes = (time: string): number => {
    if (!time) return 0;
    const [hours, minutes] = time.split(':').map(Number);
    return hours * 60 + minutes;
};

const getCoursePlacement = (course: Course) => {
    const start = timeToMinutes(course.startTime);
    const end = timeToMinutes(course.endTime);
    const duration = end - start;
    
    const topOffset = ((start - 8 * 60) / 60) * 4; // 4rem per hour
    const height = (duration / 60) * 4;

    return { top: `${topOffset}rem`, height: `${height}rem` };
};

const ScheduleBuilder: React.FC<ScheduleBuilderProps> = ({ track, year, onBack }) => {
  const { mandatoryCourses, electiveCourses } = useCourseData(track, year);
  const scheduleRef = useRef<HTMLDivElement>(null);
  const [schedule, setSchedule] = useState<Schedule>(() => {
    const initial: Schedule = { A: [], B: [], Summer: [] };
    mandatoryCourses.forEach(course => {
      const sem = course.semester === 'א' ? Semester.A : course.semester === 'ב' ? Semester.B : Semester.Summer;
      initial[sem].push(course);
    });
    return initial;
  });

  const [availableElectives, setAvailableElectives] = useState<Course[]>(electiveCourses);
  const [draggedCourse, setDraggedCourse] = useState<Course | null>(null);
  const [collision, setCollision] = useState<{ course: Course, semester: Semester, existing: Course } | null>(null);

  const totalCredits = useMemo(() => {
    return Object.values(schedule).flat().reduce((sum, course) => sum + course.credits, 0);
  }, [schedule]);
  
  const seminarsCount = useMemo(() => {
    return Object.values(schedule).flat().filter(c => c.type === 'סמינר').length;
  }, [schedule]);

  const handleDragStart = (course: Course) => {
    setDraggedCourse(course);
  };
  
  const addCourseToSchedule = (course: Course, semester: Semester, replace?: Course) => {
      setSchedule(prev => {
        let newSemCourses = [...prev[semester]];
        if (replace) {
            const index = newSemCourses.findIndex(c => c.id === replace.id);
            if (index > -1) {
                newSemCourses.splice(index, 1);
                // Add the replaced course back to electives if it was one
                if (replace.classification === 'בחירה' || (track === Track.Thesis && (replace.id.includes('318.464') || replace.id.includes('313.4006')))) {
                    setAvailableElectives(p => [...p, replace].sort((a,b) => a.semester.localeCompare(b.semester)));
                }
            }
        }
        return { ...prev, [semester]: [...newSemCourses, course] };
      });

      setAvailableElectives(prev => prev.filter(c => c.id !== course.id));
  };

  const handleDrop = (semester: Semester) => {
    if (!draggedCourse) return;
    
    // Custom collision logic for methodology choice courses
    const isDraggedQual = draggedCourse.id.includes('318.464');
    const isDraggedStats = draggedCourse.id.includes('313.4004');

    if ((isDraggedQual || isDraggedStats) && (track === Track.ProjectWithInternship || track === Track.PersonalPlan)) {
        const otherCourseId = isDraggedQual ? '313.4004' : isDraggedStats ? '318.464' : '';
        const otherCourseInSchedule = Object.values(schedule).flat().find(c => c.id.includes(otherCourseId));

        if (otherCourseInSchedule) {
            setCollision({ course: draggedCourse, semester, existing: otherCourseInSchedule });
            return;
        }
    }

    if (draggedCourse.semester !== (semester === 'A' ? 'א' : semester === 'B' ? 'ב' : 'קיץ')) {
        setDraggedCourse(null);
        return;
    }

    if (draggedCourse.format === 'א-סינכרוני') {
        addCourseToSchedule(draggedCourse, semester);
        setDraggedCourse(null);
        return;
    }

    const coursesInSemester = schedule[semester];
    const draggedStart = timeToMinutes(draggedCourse.startTime);
    const draggedEnd = timeToMinutes(draggedCourse.endTime);

    const conflictingCourse = coursesInSemester.find(c => {
        if (c.format === 'א-סינכרוני' || !c.startTime || !draggedCourse.startTime) {
            return false;
        }
        const existingStart = timeToMinutes(c.startTime);
        const existingEnd = timeToMinutes(c.endTime);
        // Overlap condition: (StartA < EndB) and (EndA > StartB)
        return draggedStart < existingEnd && draggedEnd > existingStart;
    });

    if (conflictingCourse) {
        setCollision({ course: draggedCourse, semester, existing: conflictingCourse });
        return;
    }

    addCourseToSchedule(draggedCourse, semester);
    setDraggedCourse(null);
  };
  
  const handleCollisionResolve = (replace: boolean) => {
    if (!collision) {
        setDraggedCourse(null);
        return;
    };

    if (replace) {
        addCourseToSchedule(collision.course, collision.semester, collision.existing);
    }
    
    setCollision(null);
    setDraggedCourse(null);
  };

  const removeCourse = (course: Course, semester: Semester) => {
    const isThesisRemovable = track === Track.Thesis && (course.id.includes('318.464') || course.id.includes('313.4006'));
    const isOtherTrackRemovable = (track === Track.ProjectWithInternship || track === Track.PersonalPlan) && course.id.includes('318.464');
    if (course.classification === 'חובה' && !isThesisRemovable && !isOtherTrackRemovable) return;

    setSchedule(prev => ({
      ...prev,
      [semester]: prev[semester].filter(c => c.id !== course.id)
    }));

    setAvailableElectives(prev => [...prev, course].sort((a,b) => a.semester.localeCompare(b.semester)));
  };

  const handleReset = () => {
    setSchedule(() => {
        const initial: Schedule = { A: [], B: [], Summer: [] };
        mandatoryCourses.forEach(course => {
          const sem = course.semester === 'א' ? Semester.A : course.semester === 'ב' ? Semester.B : Semester.Summer;
          initial[sem].push(course);
        });
        return initial;
      });
    setAvailableElectives(electiveCourses);
  };

  const handleDownloadPdf = () => {
    const scheduleElement = scheduleRef.current;
    if (!scheduleElement) return;

    // Create a temporary container for rendering the PDF content
    const pdfContainer = document.createElement('div');
    pdfContainer.style.direction = 'rtl';
    pdfContainer.style.fontFamily = "'Heebo', sans-serif";
    pdfContainer.style.backgroundColor = '#f9fafb'; // Match app's bg-gray-50
    pdfContainer.style.padding = '20px';
    pdfContainer.style.width = `${scheduleElement.offsetWidth}px`;

    // Clone the schedule element to render it in our off-screen container
    const scheduleClone = scheduleElement.cloneNode(true) as HTMLElement;
    pdfContainer.appendChild(scheduleClone);

    // Create and add the registration message below the schedule
    const messageElement = document.createElement('div');
    messageElement.style.textAlign = 'center';
    messageElement.style.fontSize = '16px';
    messageElement.style.marginTop = '20px';
    messageElement.style.paddingTop = '20px';
    messageElement.style.borderTop = '1px solid #e5e7eb';
    messageElement.style.color = '#374151';
    messageElement.innerHTML = `זוהי מערכת פנימית בלבד. ההרשמה הרשמית נעשית במערכת האוניברסיטה.<br/>מועד רישום לשנה ${year === Year.A ? 'א\'' : 'ב\''}: ${year === Year.A ? '17/9, 13:00-15:00' : '14/9, 13:00-15:00'}`;
    pdfContainer.appendChild(messageElement);

    // Append container to the body off-screen so html2canvas can render it
    pdfContainer.style.position = 'absolute';
    pdfContainer.style.left = '-9999px';
    document.body.appendChild(pdfContainer);

    html2canvas(pdfContainer, { scale: 2 }).then(canvas => {
      // Clean up by removing the temporary container from the body
      document.body.removeChild(pdfContainer);

      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF({
        orientation: canvas.width > canvas.height ? 'landscape' : 'portrait',
        unit: 'pt',
        format: [canvas.width, canvas.height],
      });

      pdf.addImage(imgData, 'PNG', 0, 0, canvas.width, canvas.height);
      pdf.save(`schedule-${track}-${year}.pdf`);
    });
  };


  const renderSemester = (semester: Semester) => {
    const semesterChar = semester === Semester.A ? 'א' : semester === Semester.B ? 'ב' : 'קיץ';
    const semesterCourses = schedule[semester];
    const asyncCourses = semesterCourses.filter(c => c.format === 'א-סינכרוני');
    const syncCourses = semesterCourses.filter(c => c.format !== 'א-סינכרוני');

    const courseGroups: { [key: string]: Course[] } = {};
    syncCourses.forEach(course => {
        const key = `${course.startTime}-${course.endTime}`;
        if (!courseGroups[key]) {
            courseGroups[key] = [];
        }
        courseGroups[key].push(course);
    });

    return (
      <div className="flex-1 min-w-[300px] bg-white p-4 rounded-lg shadow-md border border-gray-200">
        <h3 className="text-xl font-bold text-center mb-4 text-gray-700">{SEMESTER_NAMES[semester]}</h3>
        <div className="flex flex-col">
            <div 
                className="relative h-[48rem] bg-gray-50 rounded-md"
                onDragOver={(e) => e.preventDefault()}
                onDrop={() => handleDrop(semester)}
            >
                {TIME_SLOTS.slice(0,-1).map((time, index) => (
                    <div key={time} className="absolute text-xs text-gray-400" style={{top: `${index * 4}rem`, right: '-2.5rem'}}>{time}</div>
                ))}
                 {Object.entries(courseGroups).map(([key, courses]) => {
                    const {top, height} = getCoursePlacement(courses[0]);
                    return (
                        <div key={key} className="absolute w-full flex" style={{ top, height }}>
                            {courses.map((course, index) => {
                                const isRemovable = course.classification !== 'חובה' || 
                                    (track === Track.Thesis && (course.id.includes('318.464') || course.id.includes('313.4006'))) ||
                                    ((track === Track.ProjectWithInternship || track === Track.PersonalPlan) && course.id.includes('318.464'));
                                return (
                                <div key={course.id} className="h-full" style={{width: `${100 / courses.length}%`, padding: '0 2px'}}>
                                  <CourseItem course={course} isDraggable={false} onRemove={isRemovable ? () => removeCourse(course, semester) : undefined} />
                                </div>
                            )})}
                        </div>
                    )
                 })}
            </div>
            <div className="mt-4" onDragOver={e => e.preventDefault()} onDrop={() => handleDrop(semester)}>
                <h4 className="font-semibold text-gray-600 border-b pb-1 mb-2">קורסים א-סינכרוניים</h4>
                <div className="min-h-[6rem] bg-red-50 p-2 rounded-md space-y-2">
                    {asyncCourses.length > 0 ? asyncCourses.map(course => {
                         const isRemovable = course.classification !== 'חובה' || 
                            (track === Track.Thesis && (course.id.includes('318.464') || course.id.includes('313.4006'))) ||
                            ((track === Track.ProjectWithInternship || track === Track.PersonalPlan) && course.id.includes('318.464'));
                        return <CourseItem key={course.id} course={course} isDraggable={false} onRemove={isRemovable ? () => removeCourse(course, semester) : undefined} />
                    }) : <p className="text-sm text-gray-500 text-center pt-4">גרור קורסים לכאן</p>}
                </div>
            </div>
        </div>
      </div>
    )
  }

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-screen-2xl mx-auto" dir="rtl">
        {collision && (
            <Modal
                title="התנגשות קורסים"
                onClose={() => handleCollisionResolve(false)}
            >
                {(collision.course.id.includes('318.464') || collision.course.id.includes('313.4004')) &&
                 (collision.existing.id.includes('318.464') || collision.existing.id.includes('313.4004')) ? (
                    <>
                        <p>לא ניתן לקחת גם 'מחקר איכותני' וגם 'סטטיסטיקה לתואר שני'. יש לבחור אחד מהם.</p>
                        <p>האם ברצונך להחליף את הקורס "{collision.existing.name}" בקורס "{collision.course.name}"?</p>
                        <div className="flex justify-end gap-4 mt-4">
                            <button onClick={() => handleCollisionResolve(false)} className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400">בטל</button>
                            <button onClick={() => handleCollisionResolve(true)} className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600">החלף</button>
                        </div>
                    </>
                ) : collision.course.classification === 'בחירה' && collision.existing.classification === 'בחירה' ? (
                     <>
                        <p>לא ניתן לקחת שני קורסי בחירה באותו הזמן.</p>
                        <p>האם ברצונך להחליף את הקורס "{collision.existing.name}" בקורס "{collision.course.name}"?</p>
                        <div className="flex justify-end gap-4 mt-4">
                            <button onClick={() => handleCollisionResolve(false)} className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400">בטל</button>
                            <button onClick={() => handleCollisionResolve(true)} className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600">החלף</button>
                        </div>
                    </>
                ) : (
                    <>
                        <p>הקורס "{collision.course.name}" מתנגש עם הקורס "{collision.existing.name}".</p>
                        <p>האם ברצונך להחליף את הקורס הקיים?</p>
                        <div className="flex justify-end gap-4 mt-4">
                            <button onClick={() => handleCollisionResolve(false)} className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400">בטל</button>
                            <button onClick={() => handleCollisionResolve(true)} className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600">החלף</button>
                        </div>
                    </>
                )}
            </Modal>
        )}
      <header className="bg-white p-4 rounded-lg shadow-md mb-6 border border-gray-200 flex flex-wrap items-center justify-between gap-4">
        <div>
            <h1 className="text-2xl font-bold text-gray-800">{TRACK_NAMES[track]}</h1>
            <p className="text-lg text-gray-600">{YEAR_NAMES[year]}</p>
        </div>
        <div className="flex items-center gap-4 bg-gray-100 p-2 rounded-lg">
            <div className="text-center">
                <div className="font-bold text-lg text-blue-600">{totalCredits} / 36</div>
                <div className="text-sm text-gray-500">שש"ס</div>
            </div>
             <div className="border-r border-gray-300 h-8 mx-2"></div>
            <div className="text-center">
                <div className="font-bold text-lg text-green-600">{seminarsCount} / 2</div>
                <div className="text-sm text-gray-500">סמינריונים</div>
            </div>
        </div>
        <div className="flex flex-wrap gap-2">
            <button onClick={handleDownloadPdf} className="px-4 py-2 bg-indigo-500 text-white rounded-md hover:bg-indigo-600 transition">הורד PDF</button>
            <button onClick={handleReset} className="px-4 py-2 bg-yellow-500 text-white rounded-md hover:bg-yellow-600 transition">איפוס</button>
            <button onClick={onBack} className="px-4 py-2 bg-gray-500 text-white rounded-md hover:bg-gray-600 transition">חזרה</button>
        </div>
      </header>
       <p className="text-center text-sm text-gray-500 mb-4">זהו כלי עזר בלבד, אשר אינו מחליף את הרישום הרשמי.</p>

      <div className="flex flex-col lg:flex-row gap-6">
        <aside className="lg:w-1/4 bg-white p-4 rounded-lg shadow-md border border-gray-200">
          <h2 className="text-xl font-bold text-center mb-4 text-gray-700">קורסי בחירה</h2>
          <div className="space-y-4 max-h-[70vh] overflow-y-auto pr-2">
            {[Semester.A, Semester.B, Semester.Summer].map(sem => {
                const semesterChar = sem === Semester.A ? 'א' : sem === Semester.B ? 'ב' : 'קיץ';
                const courses = availableElectives.filter(c => c.semester === semesterChar);
                if (courses.length === 0) return null;
                return (
                    <div key={sem}>
                        <h3 className="font-semibold text-gray-600 border-b pb-1 mb-2 sticky top-0 bg-white">{SEMESTER_NAMES[sem]}</h3>
                        <div className="space-y-2">
                            {courses.map(course => (
                                <CourseItem key={course.id} course={course} isDraggable={true} onDragStart={() => handleDragStart(course)} />
                            ))}
                        </div>
                    </div>
                )
            })}
          </div>
        </aside>

        <main ref={scheduleRef} className="lg:w-3/4 flex-1 flex flex-col md:flex-row gap-6">
            {renderSemester(Semester.A)}
            {renderSemester(Semester.B)}
            {(track === Track.PersonalPlan) && renderSemester(Semester.Summer)}
        </main>
      </div>
    </div>
  );
};

export default ScheduleBuilder;