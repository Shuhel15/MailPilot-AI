-- Ensure pgvector extension exists
CREATE EXTENSION IF NOT EXISTS vector;

-- Add embedding column
ALTER TABLE "DocumentChunk"
ADD COLUMN "embedding" vector(3072);