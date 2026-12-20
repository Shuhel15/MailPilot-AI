import "server-only";

import { emailPrompt } from "@/lib/prompts/email.prompt";
import { searchDocuments } from "@/lib/documents/retriever";
import { structuredGemini } from "@/lib/gemini";

//Connect existing Prompt + Gemini using LCEL
const emailGenerationChain = emailPrompt.pipe(structuredGemini);
//RAG Email Generation Function
export async function generateEmailWithRAG(input: {
  userId: string;
  recipientEmail: string;
  emailDescription: string;
}) {
  //Retrieve relevant document chunks
  const retrievedChunks = await searchDocuments(
    input.userId,
    input.emailDescription,
    5,
  );

  if (retrievedChunks.length === 0) {
    throw new Error("No relevant document information found.");
  }

  // Prepare document context
  const documentsInformation = retrievedChunks
    .map((chunk, index) => {
      return `
Chunk ${index + 1}
Section: ${chunk.section ?? "General"}
Project: ${chunk.project ?? "N/A"}
Content: ${chunk.content}
`;
    })
    .join("\n");

  // Generate structured email
  const emailDraft = await emailGenerationChain.invoke({
    recipientEmail: input.recipientEmail,
    emailDescription: input.emailDescription,
    documentsInformation,
  });

  //Return email + retrieved sources
  return {
    emailDraft,
    retrievedChunks,
  };
}
