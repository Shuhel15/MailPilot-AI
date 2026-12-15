
import { NextRequest, NextResponse } from "next/server";
import { google } from "googleapis";
import { prisma } from "@/lib/prisma";

export async function GET(request: NextRequest) {
  const clearStateCookie = (response: NextResponse) => {
    response.cookies.delete("google_oauth_state");
    return response;
  };

  try {
    const searchParams = request.nextUrl.searchParams;

    const code = searchParams.get("code");
    const returnedState = searchParams.get("state");
    const oauthError = searchParams.get("error");

    const savedState =
      request.cookies.get("google_oauth_state")?.value;

    // User denied Google permission
    if (oauthError) {
      return clearStateCookie(
        NextResponse.json(
          { success: false, message: "Google login was cancelled." },
          { status: 400 }
        )
      );
    }

    // Verify OAuth state
    if (!savedState || !returnedState || savedState !== returnedState) {
      return clearStateCookie(
        NextResponse.json(
          { success: false, message: "Invalid OAuth state." },
          { status: 403 }
        )
      );
    }

    // Check authorization code
    if (!code) {
      return clearStateCookie(
        NextResponse.json(
          { success: false, message: "Authorization code missing." },
          { status: 400 }
        )
      );
    }

    // Create a fresh OAuth client
    const oauth2Client = new google.auth.OAuth2(
      process.env.GOOGLE_CLIENT_ID,
      process.env.GOOGLE_CLIENT_SECRET,
      process.env.GOOGLE_REDIRECT_URI
    );

    // Exchange code for tokens
    const { tokens } = await oauth2Client.getToken(code);

    oauth2Client.setCredentials(tokens);

    // Get Google user information
    const oauth2 = google.oauth2({
      auth: oauth2Client,
      version: "v2",
    });

    const { data: userInfo } = await oauth2.userinfo.get();

    // Verify Google account
    if (
      !userInfo.id ||
      !userInfo.email ||
      !userInfo.verified_email
    ) {
      return clearStateCookie(
        NextResponse.json(
          { success: false, message: "Google account verification failed." },
          { status: 403 }
        )
      );
    }

    const user = await prisma.user.upsert({
  where: {
    googleId: userInfo.id,
  },

  update: {
    name: userInfo.name,
    email: userInfo.email!,
    image: userInfo.picture,
  },

  create: {
    googleId: userInfo.id,
    name: userInfo.name,
    email: userInfo.email!,
    image: userInfo.picture,
  },
});

const successResponse = NextResponse.json({
  success: true,
  message: "Google user saved successfully.",
  user: {
    id: user.id,
    googleId: user.googleId,
    name: user.name,
    email: user.email,
    image: user.image,
  },
});

    successResponse.cookies.delete("google_oauth_state");

    return successResponse;

  } catch (error) {
    console.error("Google OAuth Callback Error:", error);

    return clearStateCookie(
      NextResponse.json(
        { success: false, message: "Google authentication failed." },
        { status: 500 }
      )
    );
  }
}
