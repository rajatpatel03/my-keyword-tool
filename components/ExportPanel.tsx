
import React from 'react';
import { KeywordGroup } from '../types';

interface ExportPanelProps {
  results: KeywordGroup[];
  seed: string;
}

export const ExportPanel: React.FC<ExportPanelProps> = ({ results, seed }) => {
  const WATERMARK = "Powered by TeckScaler.com";

  const exportToTxt = () => {
    let content = `================================================================================\n`;
    content += `   KEYFLOW PRO - ADVANCED SEARCH INTELLIGENCE BY TECKSCALER.COM\n`;
    content += `================================================================================\n\n`;
    content += `Keyword Analysis for: "${seed}"\nGenerated: ${new Date().toLocaleString()}\n\n`;
    
    content += results.map(g => `>>> ${g.title.toUpperCase()} <<<\n` + 
      g.keywords.map(k => 
        `• ${k.keyword.padEnd(35)} | Vol: ${k.searchRange.padEnd(10)} | CPC: ${k.cpc.padEnd(12)} | KD: ${k.difficulty}% | Den: ${k.keywordDensity}% | Trend: ${k.trend}`
      ).join('\n')
    ).join('\n\n');
    
    content += `\n\n--------------------------------------------------------------------------------\n${WATERMARK}\nScalable Search Intelligence Engine | Proprietary AI Analysis`;
    
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `teckscaler-keyflow-${seed.replace(/\s+/g, '-')}.txt`;
    link.click();
  };

  const exportToCsv = () => {
    let csv = `"TeckScaler.com - KeyFlow Pro Search Intelligence Report: ${seed}"\n`;
    csv += 'Keyword,Category,Search Volume Range,CPC (Est.),Keyword Difficulty,Keyword Density,Trend Direction,AI Relevance Score\n';
    
    const rows = results.flatMap(g => 
      g.keywords.map(k => `"${k.keyword}","${g.title}","${k.searchRange}","${k.cpc}","${k.difficulty}%","${k.keywordDensity}%","${k.trend}",${k.relevance}`)
    ).join('\n');
    
    const blob = new Blob([csv + rows + `\n\n"Data Provided by TeckScaler.com AI Engine"`], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `teckscaler-keyflow-${seed.replace(/\s+/g, '-')}.csv`;
    link.click();
  };

  return (
    <div className="flex items-center space-x-3">
      <button 
        onClick={exportToTxt}
        className="flex items-center space-x-2 px-5 py-2.5 text-xs font-bold bg-white/5 text-slate-300 rounded-full border border-white/10 hover:bg-white/10 transition-all uppercase tracking-widest"
      >
        <i className="fas fa-file-invoice text-[#d0871b]"></i>
        <span>Text Report</span>
      </button>
      <button 
        onClick={exportToCsv}
        className="flex items-center space-x-2 px-5 py-2.5 text-xs font-bold bg-[#d0871b]/10 text-[#d0871b] rounded-full border border-[#d0871b]/20 hover:bg-[#d0871b]/20 transition-all uppercase tracking-widest"
      >
        <i className="fas fa-file-csv"></i>
        <span>CSV Export</span>
      </button>
    </div>
  );
};
