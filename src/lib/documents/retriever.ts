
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

  // 1. Convert user query into an embedding
  const queryEmbedding = await embedQueryText(query);

  // 2. Convert embedding array into pgvector format
  const vectorString = `[${queryEmbedding.join(",")}]`;

  // 3. Retrieve semantically relevant chunks
  // 4. Also retrieve important personal information chunks
  const results = await prisma.$queryRaw<RetrievedChunk[]>`
    WITH semantic_results AS (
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
    ),

    important_results AS (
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
        AND (
          LOWER(COALESCE(dc.section, '')) LIKE '%general information%'
          OR LOWER(COALESCE(dc.section, '')) LIKE '%contact information%'
          OR LOWER(COALESCE(dc.section, '')) LIKE '%personal information%'
        )
      ORDER BY dc."chunkIndex" ASC
      LIMIT 2
    )

    SELECT * FROM semantic_results

    UNION

    SELECT * FROM important_results

    ORDER BY distance ASC
  `;

  return results;
}
