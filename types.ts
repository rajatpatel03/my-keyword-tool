
export interface KeywordResult {
  keyword: string;
  relevance: number; // 0-100
  category: 'question' | 'preposition' | 'comparison' | 'alphabetical' | 'related';
  searchRange: string; // e.g., "1K - 10K"
  difficulty: number; // 0-100
  trend: 'up' | 'down' | 'stable';
  cpc: string; // e.g., "$0.50 - $2.50"
  keywordDensity: number; // 0-100 representing SEO competition density
  serpFeatures: string[]; // e.g., ["featured_snippet", "people_also_ask", "image_pack"]
}

export interface GroundingResult {
  title: string;
  uri: string;
}

export interface KeywordGroup {
  title: string;
  keywords: KeywordResult[];
}

export interface Localization {
  country: string;
  language: string;
}

export interface AnalysisState {
  seed: string;
  isAnalyzing: boolean;
  results: KeywordGroup[];
  topResults: GroundingResult[];
  error: string | null;
  localization: Localization;
}
