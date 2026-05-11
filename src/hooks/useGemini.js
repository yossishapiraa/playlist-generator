import { buildPrompt } from '../utils/buildPrompt';
import { parseGeminiResponse } from '../utils/parseGeminiResponse';
import { GoogleGenAI } from '@google/genai';

export const callGemini = async ({ vibeText, genres, moods, artists, count, apiKey }) => {
  const prompt = buildPrompt({ vibeText, genres, moods, artists, count });

  try {
    const ai = new GoogleGenAI({ apiKey });
    
    // We use the new SDK as requested
    const response = await ai.models.generateContent({
      model: 'gemini-flash-latest',
      contents: prompt,
      config: {
        temperature: 0.9,
        maxOutputTokens: 8192,
      }
    });

    return parseGeminiResponse(response.text);
  } catch (err) {
    console.error("Gemini SDK Error Object:", err);
    
    const detailedMessage = err.message || '';
    if (detailedMessage.includes('429') || detailedMessage.includes('quota')) {
      throw new Error(`Gemini: חריגת מכסה (429). ${detailedMessage}`);
    }
    if (detailedMessage.includes('400') || detailedMessage.includes('API key')) {
      throw new Error(`Gemini Error (400): ${detailedMessage || 'בקשה שגויה / API Key לא תקין'}`);
    }
    throw new Error(`Gemini error: ${detailedMessage}`);
  }
};
