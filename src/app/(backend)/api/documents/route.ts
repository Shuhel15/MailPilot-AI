
import { NextResponse } from "next/server";

import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    // 1. Authenticate user
    const session = await auth();
    const userId = session?.user?.id;

    if (!userId) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    // 2. Fetch only logged-in user's documents
    const documents = await prisma.document.findMany({
      where: {
        userId,
      },
      select: {
        id: true,
        fileName: true,
        format: true,
        sizeBytes: true,
        createdAt: true,
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    // 3. Return documents
    return NextResponse.json({
      success: true,
      documents,
    });
  } catch (error) {
    console.error("Fetch documents error:", error);

    return NextResponse.json(
      { error: "Failed to fetch documents." },
      { status: 500 }
    );
  }
}
