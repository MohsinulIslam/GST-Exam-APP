
import React from 'react';
import { DayData } from '../types';

interface DayCardProps {
  data: DayData;
  isDone: boolean;
  onToggle: () => void;
}

const DayCard: React.FC<DayCardProps> = ({ data, isDone, onToggle }) => {
  const dateStr = data.date.toLocaleDateString('bn-BD', { day: 'numeric', month: 'long' });

  return (
    <div 
      className={`group p-4 rounded-xl shadow-sm border transition-all duration-300 flex items-center justify-between
        ${isDone 
          ? 'bg-green-50 border-green-200 opacity-90' 
          : 'bg-white border-slate-200 hover:border-blue-300 hover:shadow-md'
        }
        ${!isDone ? 'border-l-[6px] border-l-blue-500' : 'border-l-[6px] border-l-green-500'}
      `}
    >
      <div className="flex-1">
        <div className="flex items-center gap-2 mb-1">
          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase
            ${isDone ? 'bg-green-200 text-green-700' : 'bg-slate-100 text-slate-500'}
          `}>
            দিন {data.day}
          </span>
          <span className="text-xs font-semibold text-slate-500">{dateStr}</span>
        </div>
        <div className={`text-md font-semibold mb-1 transition-colors ${isDone ? 'text-green-800' : 'text-slate-800'}`}>
          {data.content}
        </div>
        <div className={`text-sm font-medium ${isDone ? 'text-green-600' : 'text-blue-600'}`}>
          পৃষ্ঠা: {data.startPage} — {data.endPage} ({data.pagesThisDay}টি)
        </div>
      </div>
      
      <button 
        onClick={onToggle}
        className={`ml-4 w-12 h-12 rounded-full border-2 flex items-center justify-center transition-all transform active:scale-90
          ${isDone 
            ? 'bg-green-500 border-green-500 text-white shadow-green-200' 
            : 'border-slate-200 text-slate-300 hover:border-blue-500 hover:text-blue-500'
          }
        `}
        aria-label={`Mark day ${data.day} as complete`}
      >
        <svg 
          xmlns="http://www.w3.org/2000/svg" 
          className={`h-6 w-6 transition-transform ${isDone ? 'scale-110' : 'scale-100'}`} 
          fill="none" 
          viewBox="0 0 24 24" 
          stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
        </svg>
      </button>
    </div>
  );
};

export default DayCard;
