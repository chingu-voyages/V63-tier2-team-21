import { GoogleGenAI } from "@google/genai";

export default async (request) => {
  if (request.method !== "POST") {
    return Response.json(
      { success: false, message: "Method not allowed" },
      { status: 405 }
    );
  }

  try {
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      throw new Error("Gemini API key is not configured.");
    }

    const ai = new GoogleGenAI({ apiKey });

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash-lite",
      contents: "Suggest three creative names for a community event.",
    });

    return Response.json({
      success: true,
      message: response.text,
    });
  } catch (error) {
    console.error("Gemini error:", error);

    return Response.json(
      {
        success: false,
        message: "Unable to get a response from Gemini.",
      },
      { status: 500 }
    );
  }
};