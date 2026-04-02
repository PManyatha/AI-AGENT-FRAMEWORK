import OpenAI from "openai";
import dotenv from "dotenv";

dotenv.config();

let client = null;

export function getOpenAIClient() {
  if (client) return client;

  const openaiKey = process.env.OPENAI_API_KEY || process.env.GEMINI_API_KEY;

  if (!openaiKey) {
    throw new Error(
      "Missing OPENAI_API_KEY. OpenAI-based generation requires a valid OpenAI key in .env."
    );
  }

  client = new OpenAI({
    apiKey: openaiKey
  });

  return client;
}