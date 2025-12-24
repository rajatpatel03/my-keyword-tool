
import { GoogleGenAI, Type } from "@google/genai";
import { KeywordGroup, GroundingResult, Localization } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const analyzeKeyword = async (seed: string, locale: Localization): Promise<KeywordGroup[]> => {
  if (!process.env.API_KEY) {
    throw new Error("API Key is missing. Please ensure process.env.API_KEY is configured.");
  }

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Analyze the keyword "${seed}" for a target audience in ${locale.country} speaking ${locale.language}. 
    Provide comprehensive keyword research results relevant to this specific region and language.
    
    Find:
    1. Questions (how, what, why, where, are)
    2. Prepositions (can, for, is, near, to, with, without)
    3. Comparisons (and, vs, versus, or)
    4. Alphabetical variations (seed + a-z)
    5. Related commercial and informational terms.
    
    For each keyword, estimate:
    - Search volume range specific to ${locale.country}
    - Keyword difficulty (0-100 percentage)
    - Search trend (up, down, or stable)
    - CPC (Estimated Cost Per Click in local currency context or USD)
    - SEO Keyword Density / Competition Score (0-100)
    - SERP Features likely present. Choose from: "featured_snippet", "people_also_ask", "image_pack", "video_pack", "local_pack", "shopping_results", "sitelinks", "knowledge_panel".
    
    Ensure results reflect actual human search intent in ${locale.country} and provide realistic estimates.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING, description: "Category title e.g., 'Questions', 'Alphabetical'" },
            keywords: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  keyword: { type: Type.STRING },
                  relevance: { type: Type.NUMBER },
                  category: { type: Type.STRING },
                  searchRange: { type: Type.STRING },
                  difficulty: { type: Type.NUMBER },
                  trend: { type: Type.STRING },
                  cpc: { type: Type.STRING },
                  keywordDensity: { type: Type.NUMBER },
                  serpFeatures: { 
                    type: Type.ARRAY, 
                    items: { type: Type.STRING }
                  }
                },
                required: ["keyword", "relevance", "category", "searchRange", "difficulty", "trend", "cpc", "keywordDensity", "serpFeatures"]
              }
            }
          },
          required: ["title", "keywords"]
        }
      }
    }
  });

  try {
    const data = JSON.parse(response.text.trim());
    return data;
  } catch (err) {
    console.error("Failed to parse Gemini response", err);
    throw new Error("Received invalid data format from AI.");
  }
};

export const fetchTopGoogleResults = async (seed: string, locale: Localization): Promise<GroundingResult[]> => {
  if (!process.env.API_KEY) {
    throw new Error("API Key is missing.");
  }

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `What are the top 10 search results on Google for the keyword "${seed}" as seen by a user in ${locale.country} speaking ${locale.language}?`,
    config: {
      tools: [{ googleSearch: {} }],
    },
  });

  const chunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks;
  if (!chunks) return [];

  const results: GroundingResult[] = chunks
    .filter((chunk: any) => chunk.web && chunk.web.uri && chunk.web.title)
    .map((chunk: any) => ({
      title: chunk.web.title,
      uri: chunk.web.uri,
    }));

  return results.slice(0, 10);
};
