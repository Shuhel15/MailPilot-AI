
import "server-only";

import { prisma } from "@/lib/prisma";
import { cloudinary } from "@/lib/cloudinary";

export async function getAttachmentDocuments(
  userId: string,
  documentIds: string[]
) {
  if (documentIds.length === 0) {
    return [];
  }

  // Find only documents owned by this user
  const documents = await prisma.document.findMany({
    where: {
      id: {
        in: documentIds,
      },
      userId,
    },
  });

  // Verify every selected document exists
  if (documents.length !== new Set(documentIds).size) {
    throw new Error(
      "One or more selected documents were not found or do not belong to you."
    );
  }

  // Only PDF files can be attached
  const nonPdfDocuments = documents.filter(
    (document) =>
      !document.fileName.toLowerCase().endsWith(".pdf")
  );

  if (nonPdfDocuments.length > 0) {
    throw new Error("Only PDF documents can be attached.");
  }

  return documents;
}

// Download actual PDF files from Cloudinary
export async function downloadAttachmentDocuments(
  documents: Awaited<ReturnType<typeof getAttachmentDocuments>>
) {
  const attachments = await Promise.all(
    documents.map(async (document) => {
      const pdfUrl = cloudinary.utils.private_download_url(
        document.publicId,
        "pdf",
        {
          resource_type: "raw",
          type: "upload",
          attachment: false,
        }
      );

      const response = await fetch(pdfUrl);

      if (!response.ok) {
        throw new Error(
          `Failed to download ${document.fileName}: HTTP ${response.status}`
        );
      }

      const buffer = Buffer.from(await response.arrayBuffer());

      return {
        fileName: document.fileName,
        buffer,
        mimeType: "application/pdf",
      };
    })
  );

  return attachments;
}