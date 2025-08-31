import React, { useState } from 'react';
import { Track, Year } from '../types';
import { TRACK_NAMES, YEAR_NAMES } from '../constants';

interface LandingPageProps {
  onStart: (track: Track, year: Year) => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ onStart }) => {
  const [selectedTrack, setSelectedTrack] = useState<Track>(Track.Project);
  const [selectedYear, setSelectedYear] = useState<Year>(Year.A);

  const tracks = [
    { id: Track.Project, name: TRACK_NAMES[Track.Project] },
    { id: Track.Thesis, name: TRACK_NAMES[Track.Thesis] },
    { id: Track.ProjectWithInternship, name: TRACK_NAMES[Track.ProjectWithInternship] },
    { id: Track.PersonalPlan, name: TRACK_NAMES[Track.PersonalPlan] },
  ];

  const years = [
    { id: Year.A, name: YEAR_NAMES[Year.A] },
    { id: Year.B, name: YEAR_NAMES[Year.B] },
  ];
  
  const isYearSelectionDisabled = selectedTrack === Track.ProjectWithInternship || selectedTrack === Track.PersonalPlan;

  const handleTrackSelection = (trackId: Track) => {
    setSelectedTrack(trackId);
    if (trackId === Track.ProjectWithInternship || trackId === Track.PersonalPlan) {
      setSelectedYear(Year.A);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4 sm:p-6 bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="w-full max-w-3xl bg-white p-8 rounded-2xl shadow-lg border border-gray-200 text-center">
        <h1 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-4">
          בניית מערכת שעות לתואר שני
        </h1>
        <p className="text-lg text-gray-600 mb-8">
          האפליקציה נועדה לתכנון מערכת. אם אין מנחה לתזה בשלב הזה, אנא בנו מערכת עבור פרויקט גמר.
        </p>

        <div className="space-y-6">
          <div>
            <h2 className="text-xl font-semibold text-gray-700 mb-3">בחירת מסלול</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {tracks.map((track) => (
                <button
                  key={track.id}
                  onClick={() => handleTrackSelection(track.id)}
                  className={`p-4 rounded-lg text-right transition-all duration-200 border-2 ${
                    selectedTrack === track.id
                      ? 'bg-blue-500 text-white border-blue-500 shadow-md scale-105'
                      : 'bg-white text-gray-700 border-gray-300 hover:border-blue-400 hover:bg-blue-50'
                  }`}
                >
                  {track.name}
                </button>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-gray-700 mb-3">בחירת שנה</h2>
            <div className="flex justify-center gap-4">
              {years.map((year) => (
                 <button
                  key={year.id}
                  onClick={() => !isYearSelectionDisabled && setSelectedYear(year.id)}
                  className={`px-8 py-3 rounded-lg text-lg transition-all duration-200 border-2 ${
                    selectedYear === year.id
                      ? 'bg-blue-500 text-white border-blue-500 shadow-md'
                      : isYearSelectionDisabled
                        ? 'bg-gray-200 text-gray-500 border-gray-300 cursor-not-allowed'
                        : 'bg-white text-gray-700 border-gray-300 hover:border-blue-400 hover:bg-blue-50'
                  }`}
                  disabled={isYearSelectionDisabled && year.id !== selectedYear}
                >
                  {year.name}
                </button>
              ))}
            </div>
             {isYearSelectionDisabled && (
                <p className="text-sm text-gray-500 mt-2">מסלול זה רלוונטי לשנה א' בלבד</p>
            )}
          </div>
        </div>

        <button
          onClick={() => onStart(selectedTrack, isYearSelectionDisabled ? Year.A : selectedYear)}
          className="mt-10 px-12 py-4 bg-green-500 text-white text-xl font-bold rounded-lg shadow-lg hover:bg-green-600 transition-transform transform hover:scale-105"
        >
          המשך
        </button>
      </div>
    </div>
  );
};

export default LandingPage;