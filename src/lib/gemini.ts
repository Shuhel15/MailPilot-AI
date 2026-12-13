
import { ChatGoogle } from "@langchain/google";
import { emailSchema } from "./schemas/email.schema";

export const gemini = new ChatGoogle({
  model: "gemini-3.5-flash-lite",
  apiKey: process.env.GEMINI_API_KEY,
});

export const structuredGemini = gemini.withStructuredOutput(
  emailSchema
)