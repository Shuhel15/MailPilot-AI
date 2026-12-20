
import "server-only";

import { prisma } from "@/lib/prisma";
import { embedQueryText } from "@/lib/documents/embeddings";

type RetrievedChunk = {
  id: string;
  content: string;
  section: string | null;
  project: string | null;
  chunkIndex: number;
  distance: number;
};

export async function searchDocuments(
  userId: string,
  query: string,
  limit = 5
): Promise<RetrievedChunk[]> {
  if (!query.trim()) {
    throw new Error("Search query cannot be empty");
  }

  // Convert user query into an embedding
  const queryEmbedding = await embedQueryText(query);

  // Convert embedding array into pgvector format
  const vectorString = `[${queryEmbedding.join(",")}]`;

  // Search similar vectors in Neon
  const results = await prisma.$queryRaw<RetrievedChunk[]>`
    SELECT
      dc.id,
      dc.content,
      dc.section,
      dc.project,
      dc."chunkIndex",
      dc.embedding <=> ${vectorString}::vector AS distance
    FROM "DocumentChunk" dc
    INNER JOIN "Document" d
      ON d.id = dc."documentId"
    WHERE
      d."userId" = ${userId}
      AND dc.embedding IS NOT NULL
    ORDER BY dc.embedding <=> ${vectorString}::vector
    LIMIT ${limit}
  `;

  return results;
}
