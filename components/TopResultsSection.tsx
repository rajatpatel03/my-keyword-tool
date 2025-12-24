
import React from 'react';
import { GroundingResult } from '../types';

interface TopResultsSectionProps {
  results: GroundingResult[];
}

export const TopResultsSection: React.FC<TopResultsSectionProps> = ({ results }) => {
  if (results.length === 0) return null;

  return (
    <div className="mt-12 mb-16 animate-fade-in-up">
      <div className="flex items-center space-x-3 mb-8">
        <div className="w-10 h-10 bg-emerald-500/10 rounded-xl flex items-center justify-center border border-emerald-500/20">
          <i className="fab fa-google text-emerald-400"></i>
        </div>
        <div>
          <h3 className="text-2xl font-bold text-white tracking-tight">Real-time SERP Data</h3>
          <p className="text-slate-500 text-sm">Top ranking organic results for this keyword</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {results.map((result, idx) => (
          <a
            key={idx}
            href={result.uri}
            target="_blank"
            rel="noopener noreferrer"
            className="group glass p-5 rounded-2xl border-white/5 hover:border-emerald-500/30 hover:bg-emerald-500/5 transition-all flex items-start space-x-4"
            style={{ animationDelay: `${idx * 100}ms` }}
          >
            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-[10px] font-bold text-slate-500 group-hover:text-emerald-400 group-hover:bg-emerald-500/10 transition-colors">
              {idx + 1}
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="text-slate-200 font-semibold text-sm truncate group-hover:text-white transition-colors">
                {result.title}
              </h4>
              <p className="text-slate-500 text-[10px] truncate mt-1 group-hover:text-slate-400">
                {result.uri}
              </p>
            </div>
            <i className="fas fa-external-link-alt text-[10px] text-slate-700 group-hover:text-emerald-500 transition-colors pt-1"></i>
          </a>
        ))}
      </div>
    </div>
  );
};
