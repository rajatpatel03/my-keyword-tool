
import React from 'react';

export const Header: React.FC = () => {
  return (
    <nav className="glass sticky top-0 z-50 px-8 py-5 flex justify-between items-center border-b border-white/5">
      <div className="flex items-center space-x-3">
        <div className="w-10 h-10 bg-[#d0871b] rounded-xl flex items-center justify-center shadow-2xl shadow-[#d0871b]/20">
          <i className="fas fa-key text-white text-lg"></i>
        </div>
        <div className="flex flex-col">
          <span className="text-xl font-black tracking-tight leading-none text-white">KEYFLOW <span className="text-[#d0871b]">PRO</span></span>
          <span className="text-[10px] text-slate-400 font-bold tracking-widest uppercase opacity-70">By TeckScaler</span>
        </div>
      </div>
      
      <div className="hidden md:flex items-center space-x-10 text-sm font-semibold tracking-wide uppercase text-slate-400">
        <a href="#" className="hover:text-[#d0871b] transition-colors">Network</a>
        <a href="#" className="hover:text-[#d0871b] transition-colors">Resources</a>
        <button className="px-6 py-2.5 bg-white/5 rounded-full text-white border border-white/10 hover:border-[#d0871b]/40 hover:bg-[#d0871b]/10 transition-all">
          Console
        </button>
      </div>
    </nav>
  );
};
