
import { NextRequest, NextResponse } from "next/server";

import { auth } from "@/lib/auth";
import { cloudinary } from "@/lib/cloudinary";
import { prisma } from "@/lib/prisma";

type RouteContext = {
  params: Promise<{
    documentId: string;
  }>;
};

export async function DELETE(
  _request: NextRequest,
  { params }: RouteContext
) {
  try {
    const session = await auth();
    const userId = session?.user?.id;

    if (!userId) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    const { documentId } = await params;

    const document = await prisma.document.findFirst({
      where: {
        id: documentId,
        userId,
      },
    });

    if (!document) {
      return NextResponse.json(
        { error: "Document not found." },
        { status: 404 }
      );
    }

    //Delete actual file from Cloudinary
    await cloudinary.uploader.destroy(document.publicId, {
      resource_type: document.resourceType as "raw",
    });

    await prisma.document.delete({
      where: {
        id: document.id,
      },
    });

    return NextResponse.json({
      success: true,
      message: "Document deleted successfully.",
    });
  } catch (error) {
    console.error("Document deletion error:", error);

    return NextResponse.json(
      { error: "Failed to delete document." },
      { status: 500 }
    );
  }
}
