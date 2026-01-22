
import React from 'react';
import { DayData, ProgressState } from '../types';
import DayCard from './DayCard';

interface TimelineProps {
  data: DayData[];
  progress: ProgressState;
  onToggle: (day: number) => void;
}

const Timeline: React.FC<TimelineProps> = ({ data, progress, onToggle }) => {
  // Group by phase for better visuals
  const groups: { [key: string]: DayData[] } = {};
  data.forEach(item => {
    if (!groups[item.phaseTitle]) {
      groups[item.phaseTitle] = [];
    }
    groups[item.phaseTitle].push(item);
  });

  return (
    <div className="space-y-8">
      {Object.entries(groups).map(([title, items]) => (
        <div key={title} className="animate-in fade-in slide-in-from-bottom-2 duration-500">
          <div className="flex items-center gap-3 pt-6 pb-2 text-lg font-bold text-blue-800 border-b-2 border-blue-100 mb-6">
            <span className="bg-blue-600 text-white w-6 h-6 rounded-full flex items-center justify-center text-xs">
              {title.split(' ')[1]}
            </span>
            {title}
          </div>
          <div className="grid gap-4">
            {items.map(item => (
              <DayCard
                key={item.day}
                data={item}
                isDone={!!progress[item.day]}
                onToggle={() => onToggle(item.day)}
              />
            ))}
          </div>
        </div>
      ))}
      
      {data.length === 0 && (
        <div className="text-center py-20 text-slate-400">
          <p className="text-lg">কোনো তথ্য পাওয়া যায়নি</p>
          <p className="text-sm">অন্য কোনো শব্দ দিয়ে অনুসন্ধান করুন</p>
        </div>
      )}
    </div>
  );
};

export default Timeline;
