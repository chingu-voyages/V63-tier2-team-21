/* global process */
import { GoogleGenAI } from "@google/genai";

// Netlify Function: builds a prompt from the event and brief, calls Gemini, and returns plain-text promotional copy
export default async (request) => {
  if (request.method !== "POST") {
    return Response.json(
      { success: false, message: "Method not allowed" },
      { status: 405 }
    );
  }

  try {
    const { event, brief } = await request.json();
    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash-lite",
      contents: `Write short, ready-to-post promotional copy (plain text only, no markdown asterisks or intro text) for:
Event: ${event.name} on ${event.date} at ${event.location} ${
        event.link ? `(${event.link})` : ""
      }
Audience: ${brief.audience} | Goal: ${brief.purpose} | Tone: ${
        brief.tone
      } | CTA: ${brief.cta}`,
    });

    return Response.json({ success: true, copy: response.text.trim() });
  } catch (error) {
    console.error("Promo generation error:", error);
    return Response.json(
      { success: false, message: "Unable to generate promotional copy." },
      { status: 500 }
    );
  }
};
