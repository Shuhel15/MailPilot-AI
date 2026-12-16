import { randomBytes } from "crypto";
import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import {
  createGoogleOAuthClient,
  gmailScopes,
  googleIdentityScopes,
} from "@/lib/google/oauth";

export async function GET() {
  try {
    //Check Logged-in user
    const session = await auth();

    if (!session?.user?.id) {
      return NextResponse.json(
        {
          error: "Unauthorized. Please login first.",
        },
        { status: 401 },
      );
    }

    //Generate a secure random state.
    const state = randomBytes(32).toString("hex");

    //Save state in DB
    await prisma.oAuthState.create({
      data: {
        state,
        userId: session.user.id,
        expiresAt: new Date(Date.now() + 10 * 60 * 1000),
      },
    });

    const oauth2Client = createGoogleOAuthClient();
    //Generate Google authorization URL

    const authorizationUrl = oauth2Client.generateAuthUrl({
      access_type: "offline",
      prompt: "consent",
      scope: [...gmailScopes, ...googleIdentityScopes],
      state,
    });

    //Redirect user to google
    return NextResponse.redirect(authorizationUrl);
  } catch (error) {
    console.error("Gmail connection error:", error);

    return NextResponse.json(
      { error: "Failed to initiate Gmail connection." },
      { status: 500 },
    );
  }
}
