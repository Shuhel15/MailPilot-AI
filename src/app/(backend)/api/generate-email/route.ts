
import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { generateEmailWithRAG } from "@/lib/agents/rag-email-chain";

export async function POST(request: Request) {
  try {
    const session = await auth();

    if (!session?.user?.id) {
      return NextResponse.json(
        {
          success: false,
          message: "Unauthorized",
        },
        { status: 401 }
      );
    }

    const body = await request.json();

    // Generate email using RAG
    const result = await generateEmailWithRAG({
      userId: session.user.id,
      recipientEmail: body.recipientEmail,
      emailDescription: body.emailDescription,
    });

    // Return generated email and sources
    return NextResponse.json({
      success: true,
      email: result.emailDraft,
      sources: result.retrievedChunks,
    });

  } catch (error) {
    console.error("RAG Email Generation Error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to generate email",
      },
      { status: 500 }
    );
  }
}
