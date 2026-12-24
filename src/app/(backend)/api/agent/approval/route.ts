import { NextResponse } from "next/server";
import { Command } from "@langchain/langgraph";

import { auth } from "@/lib/auth";
import { mailpilotGraph } from "@/lib/agents/mailpilot.graph";

export async function POST(request: Request) {
  try {
    const session = await auth();

    if (!session?.user?.id) {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 },
      );
    }

    const { threadId, decision, subject, body } = await request.json();

    // Validate approval request
    if (
      typeof threadId !== "string" ||
      !["approve", "reject"].includes(decision)
    ) {
      return NextResponse.json(
        { success: false, message: "Invalid approval request" },
        { status: 400 },
      );
    }

    // Approved emails must contain subject and body
    if (
      decision === "approve" &&
      (typeof subject !== "string" ||
        !subject.trim() ||
        typeof body !== "string" ||
        !body.trim())
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Email subject and body are required.",
        },
        { status: 400 },
      );
    }

    const config = {
      configurable: {
        thread_id: threadId,
      },
    };

    // Verify workflow ownership
    const snapshot = await mailpilotGraph.getState(config);

    if (!snapshot.values || snapshot.values.userId !== session.user.id) {
      return NextResponse.json(
        {
          success: false,
          message: "Workflow not found or access denied.",
        },
        { status: 404 },
      );
    }

    // Resume workflow with the complete approval payload
    const result = await mailpilotGraph.invoke(
      new Command({
        resume: {
          decision,
          subject,
          body,
        },
      }),
      config,
    );

    return NextResponse.json({
      success: true,
      emailStatus: result.emailStatus,
      message:
        result.emailStatus === "SENT"
          ? "Email successfully sent through Gmail!"
          : result.emailStatus === "REJECTED"
            ? "Email rejected."
            : "Email approval processed.",
    });
  } catch (error) {
    console.error("Approval Workflow Error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to process email approval.",
      },
      { status: 500 },
    );
  }
}
