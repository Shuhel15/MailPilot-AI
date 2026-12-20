
import "server-only";

import { GoogleGenerativeAIEmbeddings } from "@langchain/google-genai";
import type { Document } from "@langchain/core/documents";

// Initialize Gemini embedding model
const embeddingModel = new GoogleGenerativeAIEmbeddings({
  model: "gemini-embedding-001",
  apiKey: process.env.GEMINI_API_KEY,
});

export async function embedDocumentChunks(chunks: Document[]) {
  if (chunks.length === 0) {
    return [];
  }

  // Extract text from every chunk
  const texts = chunks.map((chunk) => chunk.pageContent);

  // Convert all chunk texts into numerical vectors
  const vectors = await embeddingModel.embedDocuments(texts);

  // Combine original chunks with their embeddings
  return chunks.map((chunk, index) => ({
    content: chunk.pageContent,
    metadata: chunk.metadata,
    embedding: vectors[index],
  }));
}

export async function embedQueryText(query: string){
  return embeddingModel.embedQuery(query);
}