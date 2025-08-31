
import React, { useState, useCallback } from 'react';
import { Track, Year } from './types';
import LandingPage from './components/LandingPage';
import ScheduleBuilder from './components/ScheduleBuilder';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<'landing' | 'builder'>('landing');
  const [selectedTrack, setSelectedTrack] = useState<Track | null>(null);
  const [selectedYear, setSelectedYear] = useState<Year>(Year.A);

  const handleStart = useCallback((track: Track, year: Year) => {
    setSelectedTrack(track);
    setSelectedYear(year);
    setCurrentView('builder');
  }, []);

  const handleBack = useCallback(() => {
    setCurrentView('landing');
    setSelectedTrack(null);
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      {currentView === 'landing' && <LandingPage onStart={handleStart} />}
      {currentView === 'builder' && selectedTrack && (
        <ScheduleBuilder
          track={selectedTrack}
          year={selectedYear}
          onBack={handleBack}
        />
      )}
    </div>
  );
};

export default App;
