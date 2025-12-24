
import React, { useState, useEffect } from 'react';

const MESSAGES = [
  "Initializing neural search harvest...",
  "Clustering high-intent variations...",
  "Mapping user search topology...",
  "Applying semantic scaling algorithms...",
  "Processing Google trend indicators...",
  "Finalizing intelligence report..."
];

export const Loader: React.FC = () => {
  const [msgIdx, setMsgIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setMsgIdx(prev => (prev + 1) % MESSAGES.length);
    }, 2500);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex flex-col items-center space-y-10">
      <div className="relative w-32 h-32">
        <div className="absolute inset-0 border-[3px] border-[#d0871b]/10 rounded-[2.5rem]"></div>
        <div className="absolute inset-0 border-[3px] border-t-[#d0871b] border-l-[#fcd34d] rounded-[2.5rem] animate-spin"></div>
        <div className="absolute inset-6 border border-white/5 rounded-2xl flex items-center justify-center">
            <i className="fas fa-bolt text-[#d0871b] text-3xl animate-pulse"></i>
        </div>
      </div>
      <div className="text-center max-w-xs">
        <p className="text-white text-lg font-bold tracking-tight h-8">
          {MESSAGES[msgIdx]}
        </p>
        <p className="text-slate-500 text-xs mt-3 uppercase tracking-[0.2em] font-bold">Scaling Knowledge Base</p>
      </div>
    </div>
  );
};
