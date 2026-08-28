import { GoogleGenAI } from "@google/genai";

// Initialize the GoogleGenAI client with the API key from the environment variable.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const askCampusAI = async (prompt: string, userContext: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `User context: ${userContext}\n\nQuestion: ${prompt}`,
      config: {
        systemInstruction: "You are 'Campus Assistant', a helpful AI for a college utility web application. Answer campus-related questions about schedules, events, and college life based on typical academic environments. Keep responses concise and friendly.",
        temperature: 0.7,
      },
    });
    // response.text is a property that returns the string output.
    return response.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I'm sorry, I'm having trouble connecting to the campus brain right now. Please try again later!";
  }
};