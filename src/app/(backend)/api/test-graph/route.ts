
import { NextRequest, NextResponse } from "next/server";
import { Command } from "@langchain/langgraph";
import { mailpilotGraph } from "@/lib/agents/mailpilot.graph";

const config = {
  configurable: {
    thread_id: "mailpilot-hitl-test-001",
  },
};

// Start workflow
export async function GET() {
  try {
    const result = await mailpilotGraph.invoke(
      {
        recipientEmail: "hr@company.com",
        emailDescription: "Job application",
        documentsInformation:
          "Frontend Developer with React and Next.js experience.",
        emailSubject: "",
        emailBody: "",
        emailStatus: "",
      },
      config
    );

    return NextResponse.json({
      success: true,
      result,
    });
  } catch (error) {
    console.error("Graph Start Error:", error);

    return NextResponse.json(
      { success: false, message: "Workflow failed" },
      { status: 500 }
    );
  }
}

// Resume workflow
export async function POST(request: NextRequest) {
  try {
    const { decision } = await request.json();

    if (!["approve", "reject"].includes(decision)) {
      return NextResponse.json(
        { success: false, message: "Invalid decision" },
        { status: 400 }
      );
    }

    const result = await mailpilotGraph.invoke(
      new Command({ resume: decision }),
      config
    );

    return NextResponse.json({
      success: true,
      result,
    });
  } catch (error) {
    console.error("Graph Resume Error:", error);

    return NextResponse.json(
      { success: false, message: "Workflow resume failed" },
      { status: 500 }
    );
  }
}
