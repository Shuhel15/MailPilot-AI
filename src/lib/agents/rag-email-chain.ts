import "server-only";

import { emailPrompt } from "@/lib/prompts/email.prompt";
import { searchDocuments } from "@/lib/documents/retriever";
import { structuredGemini } from "@/lib/gemini";

// Connect Prompt + Gemini using LCEL
const emailGenerationChain = emailPrompt.pipe(structuredGemini);

// Remove accidentally repeated subject from the beginning of body
function cleanEmailBody(body: string, subject: string) {
  const lines = body.trim().split("\n");

  while (lines.length > 0) {
    const firstLine = lines[0].trim();

    const subjectMatch = firstLine.match(
      /^(subject|subject line)\s*:\s*(.*)$/i,
    );

    if (subjectMatch) {
      lines.shift();
      continue;
    }

    if (
      firstLine.toLowerCase().replace(/[.!?]+$/, "") ===
      subject
        .trim()
        .toLowerCase()
        .replace(/[.!?]+$/, "")
    ) {
      lines.shift();
      continue;
    }

    break;
  }

  return lines.join("\n").trim();
}

// RAG Email Generation Function
export async function generateEmailWithRAG(input: {
  userId: string;
  recipientEmail: string;
  emailDescription: string;
}) {
  // Retrieve relevant document chunks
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

  // Clean accidental subject repetition
  const cleanedEmailDraft = {
    ...emailDraft,
    body: cleanEmailBody(emailDraft.body, emailDraft.subject),
  };

  return {
    emailDraft: cleanedEmailDraft,
    retrievedChunks,
  };
}
