
import { GoogleGenAI } from "@google/genai";

// Use process.env.API_KEY directly for initialization as per guidelines
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function getAnalysisInsight(topic: string, query: string) {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `You are a Senior Data Analyst at Uber. Provide a deep professional insight on ${topic} regarding the following query: ${query}. Focus on business impact, driver retention, and dynamic pricing strategies. Use professional, data-driven language.`,
      config: {
        systemInstruction: "You are a senior analyst with 10+ years of experience in transportation tech. Your answers are concise, strategic, and use industry terminology like ARPU, churn, unit economics, and supply-demand equilibrium.",
        temperature: 0.7,
      }
    });
    // .text is a property, not a method
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Failed to fetch AI insights. Please ensure your environment is configured correctly.";
  }
}
