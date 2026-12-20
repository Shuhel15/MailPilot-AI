
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

import { auth } from "@/lib/auth";
import { searchDocuments } from "@/lib/documents/retriever";

const searchSchema = z.object({
  query: z.string().trim().min(1).max(1000),
  limit: z.number().int().min(1).max(10).default(5),
});

export async function POST(request: NextRequest) {
  try {
    const session = await auth();

    if (!session?.user?.id) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    const body: unknown = await request.json();
    const validation = searchSchema.safeParse(body);

    if (!validation.success) {
      return NextResponse.json(
        {
          error: "Invalid search input",
          details: validation.error.flatten(),
        },
        { status: 400 }
      );
    }

    const { query, limit } = validation.data;

    // Perform semantic search
    const results = await searchDocuments(
      session.user.id,
      query,
      limit
    );

    // Return relevant chunks
    return NextResponse.json({
      success: true,
      totalResults: results.length,
      results,
    });
  } catch (error) {
    console.error("Semantic Search Error:", error);

    return NextResponse.json(
      { error: "Failed to search documents" },
      { status: 500 }
    );
  }
}
