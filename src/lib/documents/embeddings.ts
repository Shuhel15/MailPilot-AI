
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

  const texts = chunks.map((chunk) => chunk.pageContent);

  const vectors = await embeddingModel.embedDocuments(texts);

  return chunks.map((chunk, index) => {
    const embedding = vectors[index];

    if (!embedding || embedding.length !== 3072) {
      throw new Error(
        `Invalid embedding at index ${index}. Expected 3072 dimensions, received ${embedding?.length ?? 0}.`
      );
    }

    return {
      content: chunk.pageContent,
      metadata: chunk.metadata,
      embedding,
    };
  });
}

export async function embedQueryText(query: string) {
  if (!query.trim()) {
    throw new Error("Embedding query cannot be empty.");
  }

  const embedding = await embeddingModel.embedQuery(query);

  if (embedding.length !== 3072) {
    throw new Error(
      `Invalid query embedding dimensions. Expected 3072, received ${embedding.length}.`
    );
  }

  return embedding;
}