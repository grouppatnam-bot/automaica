import { GoogleGenAI, Type } from "@google/genai";
import { SERVICES } from "../constants";

// Helper to get list of service names for the prompt
const serviceList = SERVICES.map(s => s.title).join(", ");

export const analyzeInquiry = async (message: string, company: string): Promise<string> => {
  const apiKey = process.env.API_KEY;

  if (!apiKey) {
    console.warn("API Key not found. Returning mock response.");
    return "Thank you for your interest. Our team will review your request and get back to you shortly.";
  }

  try {
    const ai = new GoogleGenAI({ apiKey });

    const prompt = `
      You are a senior AI Automation Consultant for 'Automaica'.
      A potential client from the company '${company}' has sent this message:
      "${message}"

      Our available services are: ${serviceList}.

      Please write a short, professional, and encouraging response (max 3 sentences).
      First, acknowledge their specific problem.
      Second, recommend 2-3 specific services from our list that would solve their problem.
      Third, invite them to book a demo call.
      Do not format as a letter, just the body text.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        temperature: 0.7,
        maxOutputTokens: 200,
      }
    });

    return response.text || "Thank you. We will be in touch soon.";

  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Thank you for your message. We have received your inquiry and will contact you manually.";
  }
};