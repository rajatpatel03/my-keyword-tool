
import React, { useState } from 'react';
import { Localization } from '../types';

interface SearchBarProps {
  onSearch: (keyword: string, locale: Localization) => void;
  isLoading: boolean;
}

const COUNTRIES = [
  "Global", "United States", "United Kingdom", "Canada", "Australia", 
  "India", "Germany", "France", "Japan", "Brazil", "Spain"
];

const LANGUAGES = [
  "English", "Spanish", "French", "German", "Japanese", 
  "Hindi", "Portuguese", "Chinese", "Italian"
];

export const SearchBar: React.FC<SearchBarProps> = ({ onSearch, isLoading }) => {
  const [input, setInput] = useState('');
  const [country, setCountry] = useState('Global');
  const [language, setLanguage] = useState('English');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim() && !isLoading) {
      onSearch(input.trim(), { country, language });
    }
  };

  return (
    <div className="flex flex-col space-y-4 max-w-3xl mx-auto w-full">
      <form onSubmit={handleSubmit} className="relative group w-full">
        <div className="absolute -inset-1 bg-[#d0871b] rounded-[2rem] blur-xl opacity-10 group-hover:opacity-20 transition duration-1000"></div>
        <div className="relative flex items-center">
          <div className="absolute left-6 text-slate-500 group-focus-within:text-[#d0871b] transition-colors">
            <i className="fas fa-search text-xl"></i>
          </div>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Analyze keyword growth potential..."
            disabled={isLoading}
            className="w-full bg-[#15311e] border border-white/10 text-white pl-16 pr-40 py-6 rounded-[2rem] focus:outline-none focus:ring-2 focus:ring-[#d0871b]/30 focus:border-[#d0871b]/40 transition-all text-xl placeholder:text-slate-600"
          />
          <button
            type="submit"
            disabled={isLoading || !input.trim()}
            className="absolute right-3 px-8 py-4 btn-gradient text-white rounded-[1.5rem] font-bold shadow-2xl disabled:opacity-50 disabled:grayscale transition-all text-sm uppercase tracking-wider"
          >
            {isLoading ? (
              <div className="flex items-center space-x-2">
                <i className="fas fa-spinner fa-spin"></i>
                <span>Processing</span>
              </div>
            ) : (
              "Analyze"
            )}
          </button>
        </div>
      </form>

      <div className="flex flex-wrap justify-center gap-4 animate-fade-in-scale">
        <div className="flex items-center space-x-3 bg-white/5 border border-white/10 px-4 py-2 rounded-2xl group hover:border-[#d0871b]/40 transition-all">
          <i className="fas fa-globe-americas text-slate-500 group-hover:text-[#d0871b]"></i>
          <select 
            value={country}
            onChange={(e) => setCountry(e.target.value)}
            className="bg-transparent text-xs font-bold text-slate-300 focus:outline-none cursor-pointer uppercase tracking-wider"
          >
            {COUNTRIES.map(c => <option key={c} value={c} className="bg-[#15311e]">{c}</option>)}
          </select>
        </div>

        <div className="flex items-center space-x-3 bg-white/5 border border-white/10 px-4 py-2 rounded-2xl group hover:border-[#d0871b]/40 transition-all">
          <i className="fas fa-language text-slate-500 group-hover:text-[#d0871b]"></i>
          <select 
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            className="bg-transparent text-xs font-bold text-slate-300 focus:outline-none cursor-pointer uppercase tracking-wider"
          >
            {LANGUAGES.map(l => <option key={l} value={l} className="bg-[#15311e]">{l}</option>)}
          </select>
        </div>
      </div>
    </div>
  );
};
