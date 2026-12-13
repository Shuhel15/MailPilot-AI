
import { NextResponse } from "next/server";
import { emailPrompt } from "@/lib/prompts/email.prompt";
import { structuredGemini } from "@/lib/gemini";

const emailChain = emailPrompt.pipe(structuredGemini);

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const response = await emailChain.invoke({
      recipientEmail: body.recipientEmail,
      emailDescription: body.emailDescription,
      documentsInformation: body.documentsInformation,
    });

    return NextResponse.json({
      success: true,
      email: response,
    });

  } catch (error) {
    console.error("Email Generation Error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to generate email",
      },
      { status: 500 }
    );
  }
}
