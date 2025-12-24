
import React from 'react';

interface SearchHistoryProps {
  history: string[];
  onSelect: (keyword: string) => void;
  onClear: () => void;
}

export const SearchHistory: React.FC<SearchHistoryProps> = ({ history, onSelect, onClear }) => {
  if (history.length === 0) return null;

  return (
    <div className="mt-8 animate-in fade-in slide-in-from-top-2 duration-700 w-full max-w-2xl mx-auto">
      <div className="flex items-center justify-between mb-4 px-1">
        <h4 className="text-[10px] font-bold uppercase tracking-[0.25em] text-slate-500 flex items-center">
          <i className="fas fa-clock-rotate-left mr-2 opacity-50"></i>
          Recent Intelligence
        </h4>
        <button 
          onClick={onClear}
          className="text-[10px] font-bold uppercase tracking-widest text-slate-600 hover:text-rose-500 transition-colors flex items-center group"
        >
          <i className="fas fa-trash-can mr-1.5 opacity-0 group-hover:opacity-100 transition-opacity"></i>
          Clear History
        </button>
      </div>
      <div className="flex flex-wrap gap-2.5">
        {history.map((term, i) => (
          <button
            key={i}
            onClick={() => onSelect(term)}
            className="px-5 py-2.5 bg-white/5 border border-white/5 rounded-2xl text-xs font-bold text-slate-400 hover:text-white hover:border-violet-500/40 hover:bg-violet-500/10 hover:shadow-lg hover:shadow-violet-500/5 transition-all flex items-center space-x-2.5 group"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-slate-700 group-hover:bg-violet-500 transition-colors"></span>
            <span>{term}</span>
          </button>
        ))}
      </div>
    </div>
  );
};
