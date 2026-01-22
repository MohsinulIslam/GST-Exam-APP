
import React from 'react';

interface DashboardProps {
  percent: number;
  daysLeft: number;
  doneCount: number;
  totalDays: number;
  isSaved?: boolean;
}

const Dashboard: React.FC<DashboardProps> = ({ percent, daysLeft, doneCount, totalDays, isSaved }) => {
  return (
    <div className="mt-8 bg-white p-6 rounded-2xl shadow-sm border border-slate-200 relative overflow-hidden">
      {/* Save Status Badge */}
      <div className={`absolute top-0 right-0 px-3 py-1 text-[10px] font-bold rounded-bl-lg transition-all duration-500 ${isSaved ? 'bg-green-500 text-white' : 'bg-slate-100 text-slate-400'}`}>
        {isSaved ? 'সংরক্ষিত হচ্ছে...' : 'প্রগতি সংরক্ষিত'}
      </div>

      <div className="flex justify-between items-center mb-2 mt-2">
        <span className="text-sm font-semibold text-slate-700">সামগ্রিক অগ্রগতি</span>
        <span className="text-sm font-bold text-blue-600">{percent}%</span>
      </div>
      <div className="w-full bg-slate-100 rounded-full h-4 overflow-hidden">
        <div 
          className="bg-blue-600 h-4 rounded-full transition-all duration-700 ease-out shadow-sm" 
          style={{ width: `${percent}%` }}
        ></div>
      </div>
      <div className="mt-4 grid grid-cols-2 gap-4 text-sm">
        <div className="bg-slate-50 p-2 rounded-lg text-center border border-slate-100">
          <div className="text-slate-500 text-xs">বাকি দিন</div>
          <div className="font-bold text-slate-800 text-lg">{daysLeft}</div>
        </div>
        <div className="bg-slate-50 p-2 rounded-lg text-center border border-slate-100">
          <div className="text-slate-500 text-xs">সম্পন্ন</div>
          <div className="font-bold text-slate-800 text-lg">{doneCount} <span className="text-slate-400 font-normal">/ {totalDays}</span></div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
