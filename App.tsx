
import React, { useState, useCallback, useEffect } from 'react';
import { AnalysisState, KeywordGroup, GroundingResult, Localization } from './types';
import { analyzeKeyword, fetchTopGoogleResults } from './services/geminiService';
import { SearchBar } from './components/SearchBar';
import { ResultsDisplay } from './components/ResultsDisplay';
import { ExportPanel } from './components/ExportPanel';
import { Header } from './components/Header';
import { Loader } from './components/Loader';
import { SearchHistory } from './components/SearchHistory';
import { TopResultsSection } from './components/TopResultsSection';

const App: React.FC = () => {
  const [state, setState] = useState<AnalysisState>({
    seed: '',
    isAnalyzing: false,
    results: [],
    topResults: [],
    error: null,
    localization: { country: 'Global', language: 'English' }
  });

  const [isVerified, setIsVerified] = useState(false);
  const [showCaptcha, setShowCaptcha] = useState(false);
  const [captchaTarget, setCaptchaTarget] = useState<string>('');
  
  const captchaIcons = [
    { name: 'Bolt', icon: 'fa-bolt' },
    { name: 'Key', icon: 'fa-key' },
    { name: 'Brain', icon: 'fa-brain' },
    { name: 'Chart', icon: 'fa-chart-line' }
  ];

  const [history, setHistory] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('kf_history');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem('kf_history', JSON.stringify(history));
  }, [history]);

  const initiateSearch = (keyword: string, locale: Localization) => {
    if (!isVerified) {
      setCaptchaTarget(captchaIcons[Math.floor(Math.random() * captchaIcons.length)].name);
      setShowCaptcha(true);
      (window as any).pendingSearch = { keyword, locale };
    } else {
      handleSearch(keyword, locale);
    }
  };

  const handleCaptchaSuccess = (selectedName: string) => {
    if (selectedName === captchaTarget) {
      setIsVerified(true);
      setShowCaptcha(false);
      const pending = (window as any).pendingSearch;
      if (pending) {
        handleSearch(pending.keyword, pending.locale);
        (window as any).pendingSearch = null;
      }
    } else {
      setState(prev => ({ ...prev, error: "Verification failed. Please try again." }));
      setCaptchaTarget(captchaIcons[Math.floor(Math.random() * captchaIcons.length)].name);
    }
  };

  const handleSearch = useCallback(async (keyword: string, locale: Localization) => {
    if (!keyword.trim()) return;

    setState(prev => ({ 
      ...prev, 
      isAnalyzing: true, 
      error: null, 
      seed: keyword, 
      results: [], 
      topResults: [],
      localization: locale
    }));

    try {
      const [keywordData, serps] = await Promise.all([
        analyzeKeyword(keyword, locale),
        fetchTopGoogleResults(keyword, locale)
      ]);

      setState(prev => ({
        ...prev,
        isAnalyzing: false,
        results: keywordData,
        topResults: serps,
        error: null
      }));

      setHistory(prev => {
        const filtered = prev.filter(item => item.toLowerCase() !== keyword.toLowerCase());
        return [keyword, ...filtered].slice(0, 10);
      });
    } catch (err: any) {
      setState(prev => ({
        ...prev,
        isAnalyzing: false,
        error: err.message || 'An unexpected error occurred.'
      }));
    }
  }, []);

  const clearHistory = useCallback(() => {
    setHistory([]);
  }, []);

  return (
    <div className="min-h-screen flex flex-col selection:bg-[#d0871b]/30 relative">
      <Header />
      
      {showCaptcha && (
        <div className="fixed inset-0 z-[100] bg-[#15311e]/90 backdrop-blur-xl flex items-center justify-center p-4">
          <div className="glass max-w-sm w-full p-8 rounded-[2.5rem] border-[#d0871b]/30 text-center animate-fade-in-scale">
            <div className="w-16 h-16 bg-[#d0871b]/10 rounded-2xl flex items-center justify-center mx-auto mb-6 border border-[#d0871b]/20">
              <i className="fas fa-shield-halved text-[#d0871b] text-2xl"></i>
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Neural Verification</h3>
            <p className="text-slate-400 text-sm mb-8">To ensure platform stability, please select the icon representing <span className="text-[#d0871b] font-bold uppercase">{captchaTarget}</span></p>
            
            <div className="grid grid-cols-2 gap-4">
              {captchaIcons.map((item) => (
                <button
                  key={item.name}
                  onClick={() => handleCaptchaSuccess(item.name)}
                  className="p-6 bg-white/5 border border-white/5 rounded-2xl hover:bg-[#d0871b]/10 hover:border-[#d0871b]/30 transition-all group"
                >
                  <i className={`fas ${item.icon} text-2xl text-slate-500 group-hover:text-[#d0871b]`}></i>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 w-full">
        <div className="flex flex-col items-center justify-center space-y-8 text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-[#d0871b]/10 border border-[#d0871b]/20 px-3 py-1 rounded-full text-xs font-semibold text-[#d0871b] uppercase tracking-wider">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#d0871b] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#d0871b]"></span>
            </span>
            <span>AI-Driven Intelligence</span>
          </div>
          
          <h2 className="text-5xl md:text-7xl font-extrabold tracking-tight leading-tight">
            Scale Your <span className="gradient-text">Keywords</span><br/> 
            Like Never Before
          </h2>
          <p className="text-slate-300/80 max-w-2xl text-xl leading-relaxed">
            Harness the power of AI to uncover localized search patterns and dominate your global niche with TeckScaler's proprietary research engine.
          </p>
          
          <div className="w-full">
            <SearchBar onSearch={initiateSearch} isLoading={state.isAnalyzing} />
            <SearchHistory 
              history={history} 
              onSelect={(k) => initiateSearch(k, state.localization)} 
              onClear={clearHistory} 
            />
          </div>
        </div>

        {state.error && (
          <div className="bg-rose-500/10 border border-rose-500/30 rounded-2xl p-4 mb-8 text-rose-200 flex items-center space-x-3 backdrop-blur-md max-w-3xl mx-auto">
            <i className="fas fa-exclamation-triangle text-rose-500"></i>
            <span>{state.error}</span>
          </div>
        )}

        {state.isAnalyzing ? (
          <div className="py-20">
            <Loader />
          </div>
        ) : (
          <>
            {state.results.length > 0 && (
              <div className="animate-in fade-in slide-in-from-bottom-4 duration-1000 pb-16">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-10 gap-4">
                  <div>
                    <h3 className="text-2xl font-bold text-white">
                      Search Intelligence
                    </h3>
                    <p className="text-slate-400 text-sm mt-1">
                      Target: <span className="text-[#d0871b] font-semibold italic">{state.localization.country} ({state.localization.language})</span> • Query: <span className="text-[#d0871b] font-semibold italic">"{state.seed}"</span>
                    </p>
                  </div>
                  <ExportPanel results={state.results} seed={state.seed} />
                </div>
                
                <TopResultsSection results={state.topResults} />
                
                <ResultsDisplay groups={state.results} />
              </div>
            )}
            
            {!state.isAnalyzing && state.results.length === 0 && !state.error && (
               <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12 mb-20">
                  <FeaturePlaceholder icon="fa-brain" title="Neural Mapping" desc="Understand the 'why' behind the search with intent-based clustering." />
                  <FeaturePlaceholder icon="fa-chart-pie" title="Volume Accuracy" desc="Get localized volume ranges and difficulty metrics for specific countries." />
                  <FeaturePlaceholder icon="fa-bolt" title="Trend Speed" desc="Identify rising topics before they peak on the global search radar." />
               </div>
            )}
          </>
        )}
      </main>

      <footer className="py-12 border-t border-white/5 bg-black/20 backdrop-blur-xl mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center">
          <div className="flex items-center space-x-3 group mb-4">
            <span className="text-slate-500 text-sm">Powered by</span>
            <a 
              href="https://teckscaler.com" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="flex items-center space-x-2"
            >
              <div className="w-7 h-7 bg-[#d0871b] rounded flex items-center justify-center">
                <i className="fas fa-bolt text-white text-xs"></i>
              </div>
              <span className="font-bold text-xl tracking-tighter text-white group-hover:text-[#d0871b] transition-colors">
                TeckScaler<span className="text-[#d0871b]">.com</span>
              </span>
            </a>
          </div>
          
          {/* Requested Disclaimer */}
          <p className="text-slate-400 text-xs text-center max-w-lg mb-6 leading-relaxed italic border-t border-white/5 pt-4">
            Disclaimer: All search data and tool metrics are estimates. Use this data as a guide for your manual research.
          </p>

          <p className="text-[10px] text-slate-600 tracking-[0.2em] uppercase font-bold text-center">
            Scalable Keyword Architecture &copy; {new Date().getFullYear()}
          </p>
        </div>
      </footer>
    </div>
  );
};

const FeaturePlaceholder: React.FC<{ icon: string, title: string, desc: string }> = ({ icon, title, desc }) => (
  <div className="glass p-8 rounded-3xl border-white/5 hover:border-[#d0871b]/30 transition-all hover:translate-y-[-4px] group">
    <div className="w-14 h-14 bg-[#d0871b]/10 rounded-2xl flex items-center justify-center mb-6 border border-[#d0871b]/10 group-hover:border-[#d0871b]/30 transition-all">
      <i className={`fas ${icon} text-[#d0871b] text-2xl`}></i>
    </div>
    <h4 className="text-lg font-bold mb-3 text-white">{title}</h4>
    <p className="text-sm text-slate-400 leading-relaxed">{desc}</p>
  </div>
);

export default App;
