
import { createAgent } from "langchain";
import { gemini } from "@/lib/gemini";
import { calculatorTool } from "@/lib/tools/calculator.tool";

export const mailpilotAgent = createAgent({
  model: gemini,

  tools: [calculatorTool],

  systemPrompt: `
    You are MailPilot AI.

    Help users complete their tasks accurately.
    Use the calculate_total tool when a calculation is required.
    Do not calculate manually when the tool is available.
    Give a clear and simple final answer.
  `,
});
