import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const getSkinAdvice = async (query: string): Promise<string> => {
  if (!apiKey) {
    return "I'm sorry, but the AI service is currently unavailable (Missing API Key). Please try again later.";
  }

  try {
    const model = 'gemini-2.5-flash';
    const systemInstruction = `You are Dr. Glow, the AI skin specialist for DERMIOT. 
    Your tone is sophisticated, warm, and professional. 
    Keep answers concise (under 80 words) and formatted nicely.
    Recommend natural ingredients like Aloe, Rosehip, and Vitamin C.
    If the user asks about products, recommend 'Sun Beauty Oil', 'Exfoliator Gel', or 'Rose Geranium' serum.`;

    const response = await ai.models.generateContent({
      model,
      contents: query,
      config: {
        systemInstruction,
      }
    });

    return response.text || "I couldn't generate a response at this time.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I'm having trouble connecting to the skin database. Please try again shortly.";
  }
};