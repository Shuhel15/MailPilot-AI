
import "server-only";

import { prisma } from "@/lib/prisma";
import { cloudinary } from "@/lib/cloudinary";
import { loadPdf } from "@/lib/documents/pdf-loader";
import { chunkDocument } from "@/lib/documents/chunker";
import { embedDocumentChunks } from "@/lib/documents/embeddings";
import { saveDocumentChunks } from "@/lib/documents/vector-store";

export async function processPdfDocument(
  documentId: string,
  userId: string,
) {
  //Find document and verify ownership
  const document = await prisma.document.findFirst({
    where: {
      id: documentId,
      userId,
    },
    select: {
      id: true,
      fileName: true,
      publicId: true,
      format: true,
    },
  });

  if (!document) {
    throw new Error("Document not found");
  }

  //Allow only PDF files
  if (
    document.format?.toLowerCase() !== "pdf" &&
    !document.fileName.toLowerCase().endsWith(".pdf")
  ) {
    throw new Error("Only PDF files are supported");
  }

  //Generate secure Cloudinary download URL
  const pdfUrl = cloudinary.utils.private_download_url(
    document.publicId,
    "pdf",
    {
      resource_type: "raw",
      type: "upload",
      attachment: false,
    },
  );

  //Extract PDF text
  const extractedDocument = await loadPdf({
    url: pdfUrl,
    fileName: document.fileName,
  });

  //Split text into chunks
  const chunks = await chunkDocument(extractedDocument);

  if (chunks.length === 0) {
    throw new Error("No readable content found in PDF");
  }

  //Generate embeddings
  const embeddedChunks = await embedDocumentChunks(chunks);

  //Save chunks and vectors
  const storageResult = await saveDocumentChunks(
    document.id,
    embeddedChunks,
  );

  return {
    fileName: document.fileName,
    totalPages: extractedDocument.metadata.totalPages,
    totalChunks: chunks.length,
    storageResult,
  };
}
