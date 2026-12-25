import { randomUUID } from "node:crypto";
import { NextResponse } from "next/server";

import { auth } from "@/lib/auth";
import { mailpilotGraph } from "@/lib/agents/mailpilot.graph";

export async function POST(request: Request) {
  try {
    const session = await auth();

    if (!session?.user?.id) {
      return NextResponse.json(
        {
          success: false,
          message: "Unauthorized",
        },
        { status: 401 },
      );
    }

    const body = await request.json();

    const recipientEmail = body.recipientEmail?.trim();
    const emailDescription = body.emailDescription?.trim();
    const attachmentDocumentIds: string[] = Array.isArray(
      body.attachmentDocumentIds,
    )
      ? body.attachmentDocumentIds
      : [];

    if (!recipientEmail || !emailDescription) {
      return NextResponse.json(
        {
          success: false,
          message: "Recipient email and email description are required.",
        },
        { status: 400 },
      );
    }

    // Create unique workflow ID
    const threadId = randomUUID();

    // Start LangGraph workflow
    const result = await mailpilotGraph.invoke(
      {
        userId: session.user.id,
        recipientEmail,
        emailDescription,
        threadId,
        documentsInformation: "",
        attachmentDocumentIds,
        emailSubject: "",
        emailBody: "",
        emailStatus: "",
        sources: [],
      },
      {
        configurable: {
          thread_id: threadId,
        },
      },
    );

    //Return generated email and workflow information
    return NextResponse.json({
      success: true,

      email: {
        subject: result.emailSubject,
        body: result.emailBody,
      },

      sources: result.sources ?? [],
      threadId,
      emailStatus: result.emailStatus,
    });
  } catch (error) {
    console.error("LangGraph Email Generation Error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to generate email.",
      },
      { status: 500 },
    );
  }
}
