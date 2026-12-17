"use server";
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: process.env.GOOGLE_GENAI_API_KEY || "",
});

export async function generateText(prompt: string): Promise<string> {
  const interaction = await ai.interactions.create({
    model: "gemini-3.1-flash",
    input: prompt,
  });
  return interaction.output_text || "No response from AI.";
}
