
import React, { useState, useEffect, useMemo } from 'react';
import { PHASES, CONTENT_MAP, START_DATE, EXAM_DATE, TOTAL_DAYS } from './constants';
import { DayData, ProgressState } from './types';
import Dashboard from './components/Dashboard';
import Timeline from './components/Timeline';
import SearchBar from './components/SearchBar';

const App: React.FC = () => {
  const [progress, setProgress] = useState<ProgressState>(() => {
    try {
      const saved = localStorage.getItem('admission_progress_v2');
      return saved ? JSON.parse(saved) : {};
    } catch (e) {
      console.error("Failed to load progress", e);
      return {};
    }
  });
  
  const [lastSaved, setLastSaved] = useState<boolean>(false);
  const [searchTerm, setSearchTerm] = useState('');

  // Save progress to local storage whenever it changes
  useEffect(() => {
    localStorage.setItem('admission_progress_v2', JSON.stringify(progress));
    setLastSaved(true);
    const timer = setTimeout(() => setLastSaved(false), 2000);
    return () => clearTimeout(timer);
  }, [progress]);

  const toggleDay = (day: number) => {
    setProgress(prev => ({
      ...prev,
      [day]: !prev[day]
    }));
  };

  const resetProgress = () => {
    if (window.confirm("আপনি কি নিশ্চিত যে আপনি সমস্ত অগ্রগতি মুছে ফেলতে চান? এটি আর ফিরে পাওয়া যাবে না।")) {
      setProgress({});
      localStorage.removeItem('admission_progress_v2');
    }
  };

  const timelineData = useMemo(() => {
    const data: DayData[] = [];
    let currentPage = 1;

    PHASES.forEach(phase => {
      for (let day = phase.startDay; day <= phase.endDay; day++) {
        const date = new Date(START_DATE);
        date.setDate(START_DATE.getDate() + (day - 1));

        const startP = currentPage;
        const endP = Math.min(currentPage + phase.pagesPerDay - 1, 350);
        
        data.push({
          day,
          date,
          content: CONTENT_MAP[day] || "পূর্বের বিষয়গুলোর ধারাবাহিক রিভিশন",
          startPage: startP,
          endPage: endP,
          pagesThisDay: phase.pagesPerDay,
          phaseTitle: phase.title
        });

        currentPage = endP + 1;
        if (currentPage > 350) currentPage = 1;
      }
    });
    return data;
  }, []);

  const filteredData = timelineData.filter(item => {
    const dateStr = item.date.toLocaleDateString('bn-BD', { day: 'numeric', month: 'long' });
    return (
      item.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
      dateStr.includes(searchTerm) ||
      `দিন ${item.day}`.includes(searchTerm)
    );
  });

  const doneCount = Object.values(progress).filter(v => v === true).length;
  const progressPercent = Math.round((doneCount / TOTAL_DAYS) * 100);

  const calculateDaysLeft = () => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const diff = Math.ceil((EXAM_DATE.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
    return diff > 0 ? diff : 0;
  };

  return (
    <div className="min-h-screen p-4 md:p-8 pb-24">
      <div className="max-w-4xl mx-auto">
        <header className="text-center mb-10">
          <div className="flex justify-between items-start mb-4">
             <div className="w-10"></div> {/* Spacer */}
             <div>
                <h1 className="text-3xl md:text-4xl font-bold text-slate-800 mb-2">গুচ্ছের প্রস্তুতি ২০২৬</h1>
                <p className="text-slate-600">৩৫০ পৃষ্ঠা | ৫ বার রিভিশন | ৭৮ দিনের মিশন</p>
             </div>
             <button 
                onClick={resetProgress}
                className="p-2 text-slate-400 hover:text-red-500 transition-colors"
                title="Reset All Data"
             >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
             </button>
          </div>
          
          <Dashboard 
            percent={progressPercent} 
            daysLeft={calculateDaysLeft()} 
            doneCount={doneCount} 
            totalDays={TOTAL_DAYS}
            isSaved={lastSaved}
          />
        </header>

        <SearchBar value={searchTerm} onChange={setSearchTerm} />

        <Timeline 
          data={filteredData} 
          progress={progress} 
          onToggle={toggleDay} 
        />
      </div>

      {/* Persistent Bottom Summary for Mobile */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 p-4 md:hidden flex justify-between items-center shadow-lg z-50">
        <div className="flex flex-col">
          <span className="text-xs text-slate-500 uppercase font-bold">অগ্রগতি</span>
          <span className="text-lg font-bold text-blue-600">{progressPercent}%</span>
        </div>
        <div className="flex flex-col text-right">
          <span className="text-xs text-slate-500 uppercase font-bold">বাকি</span>
          <span className="text-lg font-bold text-slate-800">{calculateDaysLeft()} দিন</span>
        </div>
      </div>
    </div>
  );
};

export default App;
