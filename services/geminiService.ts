
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export async function askGeminiToRefine(text: string, instruction: string): Promise<string> {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `You are a professional editor in SyncPad. Refine the following text based on this instruction: "${instruction}". Keep the tone professional yet creative. Output ONLY the revised text.
      
      Text: ${text}`,
    });
    return response.text || text;
  } catch (error) {
    console.error("Gemini refinement failed:", error);
    return text;
  }
}

export async function summarizeContent(text: string): Promise<string> {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Summarize the following document content into a concise paragraph:
      
      ${text}`,
    });
    return response.text || "Summary unavailable.";
  } catch (error) {
    console.error("Gemini summary failed:", error);
    return "Summary unavailable.";
  }
}
