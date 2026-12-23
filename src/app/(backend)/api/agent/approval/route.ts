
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
        { status: 401 }
      );
    }

    //Read approval decision
    const { threadId, decision } = await request.json();

    if (
      typeof threadId !== "string" ||
      !["approve", "reject"].includes(decision)
    ) {
      return NextResponse.json(
        { success: false, message: "Invalid approval request" },
        { status: 400 }
      );
    }

    //Resume existing workflow
    const result = await mailpilotGraph.invoke(
      new Command({ resume: decision }),
      {
        configurable: {
          thread_id: threadId,
        },
      }
    );

    //Return workflow result
    return NextResponse.json({
      success: true,
      emailStatus: result.emailStatus,
      message:
        result.emailStatus === "READY_TO_SEND"
          ? "Email approved and ready to send."
          : "Email rejected.",
    });

  } catch (error) {
    console.error("Approval Workflow Error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to process email approval.",
      },
      { status: 500 }
    );
  }
}
