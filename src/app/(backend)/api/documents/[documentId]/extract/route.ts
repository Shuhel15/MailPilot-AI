
import { NextRequest, NextResponse } from "next/server";

import { auth } from "@/lib/auth";
import { processPdfDocument } from "@/lib/documents/process-document";

type RouteContext = {
  params: Promise<{
    documentId: string;
  }>;
};

export async function POST(
  _request: NextRequest,
  { params }: RouteContext,
) {
  try {
    // 1. Authenticate user
    const session = await auth();
    const userId = session?.user?.id;

    if (!userId) {
      return NextResponse.json(
        { success: false, error: "Unauthorized" },
        { status: 401 },
      );
    }

    // 2. Get document ID
    const { documentId } = await params;

    // 3. Process PDF using reusable function
    const result = await processPdfDocument(
      documentId,
      userId,
    );

    return NextResponse.json({
      success: true,
      message: "Document processed successfully.",
      document: result,
    });
  } catch (error) {
    console.error("PDF processing error:", error);

    const message =
      error instanceof Error
        ? error.message
        : "Failed to process document";

    const status = message === "Document not found" ? 404 : 500;

    return NextResponse.json(
      {
        success: false,
        error: message,
      },
      { status },
    );
  }
}
