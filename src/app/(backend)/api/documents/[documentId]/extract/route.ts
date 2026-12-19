import { NextRequest, NextResponse } from "next/server";

import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { cloudinary } from "@/lib/cloudinary";
import { loadPdf } from "@/lib/documents/pdf-loader";

type RouteContext = {
  params: Promise<{
    documentId: string;
  }>;
};

export async function POST(_request: NextRequest, { params }: RouteContext) {
  try {
    const session = await auth();
    const userId = session?.user?.id;

    if (!userId) {
      return NextResponse.json(
        { success: false, error: "Unauthorized" },
        { status: 401 },
      );
    }

    const { documentId } = await params;

    const document = await prisma.document.findFirst({
      where: {
        id: documentId,
        userId,
      },
      select: {
        fileName: true,
        publicId: true,
        format: true,
        resourceType: true,
      },
    });

    if (!document) {
      return NextResponse.json(
        { success: false, error: "Document not found" },
        { status: 404 },
      );
    }

    //Allow only PDF files
    if (
      document.format?.toLowerCase() !== "pdf" &&
      !document.fileName.toLowerCase().endsWith(".pdf")
    ) {
      return NextResponse.json(
        { success: false, error: "Only PDF files are supported" },
        { status: 400 },
      );
    }

    //Generate Cloudinary URL on the server
    const asset = await cloudinary.api.resource(document.publicId, {
      resource_type: "raw",
    });

    console.log("Cloudinary Asset Details:", {
      resourceType: asset.resource_type,
      deliveryType: asset.type,
      format: asset.format,
    });

    const pdfUrl = cloudinary.utils.private_download_url(
      document.publicId,
      "pdf",
      {
        resource_type: "raw",
        type: "upload",
        attachment: false,
      },
    );
    //Extract PDF text using our PDF Loader
    const extractedDocument = await loadPdf({
      url: pdfUrl,
      fileName: document.fileName,
    });

    //Return extracted content
    return NextResponse.json({
      success: true,
      document: {
        fileName: document.fileName,
        totalPages: extractedDocument.metadata.totalPages,
        content: extractedDocument.pageContent,
        metadata: extractedDocument.metadata,
      },
    });
  } catch (error) {
    console.error("PDF extraction error:", error);

    return NextResponse.json(
      {
        success: false,
        error: "Failed to extract PDF content",
      },
      { status: 500 },
    );
  }
}
