
import "server-only";

import { prisma } from "@/lib/prisma";

type EmbeddedChunk = {
  content: string;
  metadata: {
    section?: string;
    project?: string;
  };
  embedding: number[];
};

export async function saveDocumentChunks(
  documentId: string,
  chunks: EmbeddedChunk[]
) {
  if (chunks.length === 0) {
    return { savedChunks: 0 };
  }

  // Validate embedding dimensions
  for (const chunk of chunks) {
    if (chunk.embedding.length !== 3072) {
      throw new Error(
        `Invalid embedding dimensions: ${chunk.embedding.length}`
      );
    }
  }

  // Save all chunks inside one transaction
await prisma.$transaction(
  async (tx) => {
    await tx.documentChunk.deleteMany({
      where: { documentId },
    });

    for (const [index, chunk] of chunks.entries()) {
      const savedChunk = await tx.documentChunk.create({
        data: {
          documentId,
          content: chunk.content,
          section: chunk.metadata.section ?? null,
          project: chunk.metadata.project ?? null,
          chunkIndex: index,
        },
      });

      const vectorString = `[${chunk.embedding.join(",")}]`;

      await tx.$executeRaw`
        UPDATE "DocumentChunk"
        SET embedding = ${vectorString}::vector
        WHERE id = ${savedChunk.id}
      `;
    }
  },
  {
    maxWait: 10000,
    timeout: 30000,
  }
);

  return {
    savedChunks: chunks.length,
  };
}
