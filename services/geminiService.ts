import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const askReefIntelligence = async (question: string): Promise<string> => {
  if (!apiKey) {
    return "SYSTEM ERROR: TELEMETRY DISCONNECTED (Missing API Key).";
  }

  try {
    const model = "gemini-2.5-flash";
    const systemInstruction = `You are the 'Reef Velocity' AI, a high-performance racing-style assistant dedicated to coral reef nursery education. 
    Your tone is energetic, precise, and technical, similar to a Formula 1 engineer talking about car telemetry, but applied to marine biology.
    Keep answers concise (under 100 words). Use terms like "optimal growth parameters," "deployment," "accelerated calcification," and "biological integrity."
    Format your response as a raw data readout if possible, or a direct radio message to the driver (user).`;

    const response = await ai.models.generateContent({
      model: model,
      contents: question,
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.7,
      }
    });

    return response.text || "NO TELEMETRY DATA RECEIVED.";
  } catch (error) {
    console.error("Reef AI Error:", error);
    return "CONNECTION LOST. RE-ESTABLISH LINK.";
  }
};