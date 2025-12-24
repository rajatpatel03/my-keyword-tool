
import React, { useState, useMemo } from 'react';
import { KeywordGroup, KeywordResult } from '../types';

interface ResultsDisplayProps {
  groups: KeywordGroup[];
}

type SortOption = 'relevance' | 'difficulty_asc' | 'difficulty_desc' | 'volume' | 'trend' | 'cpc' | 'density';
type TrendFilter = 'all' | 'up' | 'stable' | 'down';

const SERP_FEATURE_MAP: Record<string, { icon: string; label: string; color: string }> = {
  featured_snippet: { icon: 'fa-quote-left', label: 'Snippet', color: 'text-amber-400' },
  people_also_ask: { icon: 'fa-question-circle', label: 'PAA', color: 'text-blue-400' },
  image_pack: { icon: 'fa-image', label: 'Images', color: 'text-emerald-400' },
  video_pack: { icon: 'fa-play-circle', label: 'Videos', color: 'text-rose-400' },
  local_pack: { icon: 'fa-map-marker-alt', label: 'Local', color: 'text-orange-400' },
  shopping_results: { icon: 'fa-shopping-cart', label: 'Shop', color: 'text-pink-400' },
  sitelinks: { icon: 'fa-sitemap', label: 'Sitelinks', color: 'text-indigo-400' },
  knowledge_panel: { icon: 'fa-info-circle', label: 'Panel', color: 'text-violet-400' },
};

export const ResultsDisplay: React.FC<ResultsDisplayProps> = ({ groups }) => {
  const [sortBy, setSortBy] = useState<SortOption>('relevance');
  const [trendFilter, setTrendFilter] = useState<TrendFilter>('all');
  const [searchTerm, setSearchTerm] = useState('');

  const parseVolume = (range: string): number => {
    const clean = range.toLowerCase().replace(/[^0-9km. -]/g, '');
    const firstPart = clean.split('-')[0].trim();
    if (firstPart.includes('m')) return parseFloat(firstPart) * 1000000;
    if (firstPart.includes('k')) return parseFloat(firstPart) * 1000;
    return parseFloat(firstPart) || 0;
  };

  const parseCpc = (cpc: string): number => {
    const clean = cpc.replace(/[^0-9.]/g, '');
    return parseFloat(clean) || 0;
  };

  const processedGroups = useMemo(() => {
    return groups.map(group => {
      let filtered = group.keywords.filter(kw => {
        const matchesSearch = kw.keyword.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesTrend = trendFilter === 'all' || kw.trend === trendFilter;
        return matchesSearch && matchesTrend;
      });

      const sorted = [...filtered].sort((a, b) => {
        switch (sortBy) {
          case 'difficulty_asc': return a.difficulty - b.difficulty;
          case 'difficulty_desc': return b.difficulty - a.difficulty;
          case 'volume': return parseVolume(b.searchRange) - parseVolume(a.searchRange);
          case 'cpc': return parseCpc(b.cpc) - parseCpc(a.cpc);
          case 'density': return b.keywordDensity - a.keywordDensity;
          case 'trend': {
            const trendMap = { up: 3, stable: 2, down: 1 };
            return trendMap[b.trend as keyof typeof trendMap] - trendMap[a.trend as keyof typeof trendMap];
          }
          case 'relevance':
          default:
            return b.relevance - a.relevance;
        }
      });

      return { ...group, keywords: sorted };
    });
  }, [groups, sortBy, trendFilter, searchTerm]);

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'up': return <i className="fas fa-caret-up text-emerald-400 text-lg"></i>;
      case 'down': return <i className="fas fa-caret-down text-rose-500 text-lg"></i>;
      default: return <i className="fas fa-minus text-slate-600"></i>;
    }
  };

  const getDifficultyColor = (diff: number) => {
    if (diff < 30) return 'text-emerald-400';
    if (diff < 70) return 'text-[#d0871b]';
    return 'text-rose-400';
  };

  const getDensityColor = (density: number) => {
    if (density < 30) return 'text-emerald-400';
    if (density < 70) return 'text-[#d0871b]';
    return 'text-rose-400';
  };

  const getDensityBarBg = (density: number) => {
    if (density < 30) return 'bg-emerald-500';
    if (density < 70) return 'bg-[#d0871b]';
    return 'bg-rose-500';
  };

  const getCategoryIcon = (title: string) => {
    const t = title.toLowerCase();
    if (t.includes('question')) return 'fa-question-circle';
    if (t.includes('preposition')) return 'fa-link';
    if (t.includes('comparison')) return 'fa-balance-scale';
    if (t.includes('alpha')) return 'fa-sort-alpha-down';
    return 'fa-layer-group';
  };

  return (
    <div className="space-y-8">
      {/* Controls Bar */}
      <div className="glass rounded-3xl p-6 border-white/5 flex flex-wrap items-center gap-6 animate-fade-in-scale">
        <div className="flex-1 min-w-[240px]">
          <div className="relative">
            <i className="fas fa-filter absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 text-xs"></i>
            <input 
              type="text" 
              placeholder="Filter results..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-2xl pl-10 pr-4 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-[#d0871b]/30 placeholder:text-slate-600"
            />
          </div>
        </div>

        <div className="flex items-center space-x-4">
          <div className="flex flex-col">
            <label className="text-[10px] uppercase tracking-widest font-bold text-slate-500 mb-1.5 ml-1">Sort By</label>
            <select 
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-xs font-bold text-slate-300 focus:outline-none focus:ring-2 focus:ring-[#d0871b]/30 cursor-pointer hover:bg-white/10 transition-all uppercase tracking-wide"
            >
              <option value="relevance" className="bg-[#15311e]">Relevance</option>
              <option value="difficulty_asc" className="bg-[#15311e]">Difficulty (Low-High)</option>
              <option value="difficulty_desc" className="bg-[#15311e]">Difficulty (High-Low)</option>
              <option value="volume" className="bg-[#15311e]">Search Volume</option>
              <option value="cpc" className="bg-[#15311e]">Highest CPC</option>
              <option value="density" className="bg-[#15311e]">Keyword Density</option>
              <option value="trend" className="bg-[#15311e]">Trending First</option>
            </select>
          </div>

          <div className="flex flex-col">
            <label className="text-[10px] uppercase tracking-widest font-bold text-slate-500 mb-1.5 ml-1">Trend</label>
            <div className="flex bg-white/5 border border-white/10 rounded-xl p-1">
              {(['all', 'up', 'stable', 'down'] as TrendFilter[]).map((t) => (
                <button
                  key={t}
                  onClick={() => setTrendFilter(t)}
                  className={`px-3 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-all ${
                    trendFilter === t 
                      ? 'bg-[#d0871b] text-white shadow-lg shadow-[#d0871b]/20' 
                      : 'text-slate-500 hover:text-slate-300'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {processedGroups.map((group, idx) => (
          <div 
            key={idx} 
            className="glass rounded-[2.5rem] overflow-hidden border-white/5 flex flex-col shadow-2xl hover:border-[#d0871b]/20 transition-all opacity-0 animate-fade-in-up"
            style={{ animationDelay: `${idx * 150}ms`, animationFillMode: 'forwards' }}
          >
            <div className="px-8 py-6 bg-white/5 border-b border-white/5 flex justify-between items-center">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 rounded-lg bg-[#d0871b]/10 flex items-center justify-center">
                  <i className={`fas ${getCategoryIcon(group.title)} text-[#d0871b] text-xs`}></i>
                </div>
                <h4 className="font-bold text-white tracking-widest uppercase text-[10px]">
                  {group.title}
                </h4>
              </div>
              <span className="text-[10px] bg-white/5 text-slate-400 px-3 py-1 rounded-full font-bold">
                {group.keywords.length} ITEMS
              </span>
            </div>
            <div className="p-3 max-h-[600px] overflow-y-auto scrollbar-thin">
              {group.keywords.length === 0 ? (
                <div className="py-20 text-center">
                  <i className="fas fa-search text-slate-700 text-2xl mb-3"></i>
                  <p className="text-slate-600 text-[10px] font-bold uppercase tracking-widest">No Matches</p>
                </div>
              ) : (
                group.keywords.map((kw, kwIdx) => (
                  <div 
                    key={kwIdx} 
                    className="group flex flex-col px-5 py-5 hover:bg-white/10 rounded-3xl transition-all cursor-default mb-2 border border-transparent hover:border-[#d0871b]/10 opacity-0 animate-fade-in-scale"
                    style={{ animationDelay: `${(idx * 150) + (kwIdx * 50) + 300}ms`, animationFillMode: 'forwards' }}
                  >
                    <div className="flex justify-between items-start mb-3 gap-2">
                      <span className="text-slate-100 font-bold text-base group-hover:text-[#fcd34d] transition-colors break-words whitespace-normal leading-tight flex-1">
                        {kw.keyword}
                      </span>
                      <div className="flex items-center space-x-2 flex-shrink-0">
                        {getTrendIcon(kw.trend)}
                        <button 
                          onClick={() => navigator.clipboard.writeText(kw.keyword)}
                          className="text-slate-600 hover:text-white opacity-0 group-hover:opacity-100 transition-opacity p-1"
                          title="Copy keyword"
                        >
                          <i className="fas fa-clone text-xs"></i>
                        </button>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-y-3 gap-x-4 mt-1">
                      <div className="flex items-center space-x-2">
                        <i className="fas fa-users-viewfinder text-slate-500 text-[10px]"></i>
                        <span className="text-slate-300 text-[10px] font-bold uppercase">{kw.searchRange}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <i className="fas fa-shield-halved text-slate-500 text-[10px]"></i>
                        <span className={`${getDifficultyColor(kw.difficulty)} text-[10px] font-bold uppercase`}>{kw.difficulty}% KD</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <i className="fas fa-hand-holding-dollar text-slate-500 text-[10px]"></i>
                        <span className="text-emerald-400 text-[10px] font-bold uppercase">{kw.cpc} CPC</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <div className="flex flex-col space-y-1">
                          <div className="flex items-center space-x-2">
                            <i className="fas fa-dna text-slate-500 text-[10px]"></i>
                            <span className={`${getDensityColor(kw.keywordDensity)} text-[10px] font-bold uppercase`}>{kw.keywordDensity}% Den</span>
                          </div>
                          <div className="w-16 h-1 bg-white/5 rounded-full overflow-hidden">
                            <div 
                              className={`h-full ${getDensityBarBg(kw.keywordDensity)} rounded-full`}
                              style={{ width: `${kw.keywordDensity}%` }}
                            />
                          </div>
                        </div>
                      </div>
                    </div>

                    {kw.serpFeatures && kw.serpFeatures.length > 0 && (
                      <div className="mt-4 pt-3 border-t border-white/5">
                        <div className="flex flex-wrap gap-2">
                          {kw.serpFeatures.map((feat) => {
                            const config = SERP_FEATURE_MAP[feat] || { icon: 'fa-layer-group', label: feat, color: 'text-slate-500' };
                            return (
                              <div key={feat} className="flex items-center space-x-1 px-2 py-0.5 rounded bg-white/5 border border-white/5" title={config.label}>
                                <i className={`fas ${config.icon} ${config.color} text-[8px]`}></i>
                                <span className="text-[8px] text-slate-400 uppercase font-bold tracking-tighter">{config.label}</span>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    <div className="mt-4 h-1 w-full bg-white/5 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-[#d0871b] to-[#fcd34d] rounded-full" 
                        style={{ width: `${kw.relevance}%` }}
                      />
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
