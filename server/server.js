
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

app.post("/api/test-gemini", async (req, res) => {
  try {
    console.log("Gemini test endpoint called");
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash-lite",
      contents: "Suggest three creative names for a community event.",
    });

    res.json({
      success: true,
      message: response.text,
    });
  } catch (error) {
  console.log("GEMINI ERROR:", error);

  res.status(500).json({
    success: false,
    message: error.message,
  });
}
});

/*app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
*/