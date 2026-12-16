import { NextRequest, NextResponse } from "next/server";
import { google } from "googleapis";

import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { encryptToken } from "@/lib/encryption";
import { createGoogleOAuthClient } from "@/lib/google/oauth";

export async function GET(request: NextRequest) {
  try {
    //Identify logged-in MailPilot user
    const session = await auth();

    if (!session?.user?.id) {
      return NextResponse.redirect(new URL("/login", request.url));
    }

    //Read Google callback parameters
    const searchParams = request.nextUrl.searchParams;

    const code = searchParams.get("code");
    const state = searchParams.get("state");
    const googleError = searchParams.get("error");

    if (googleError) {
      return NextResponse.redirect(
        new URL("/?gmail=permission-denied", request.url),
      );
    }

    if (!code || !state) {
      return NextResponse.json(
        { error: "Missing OAuth code or state." },
        { status: 400 },
      );
    }

    //Verify OAuth state from database
    const stateResult = await prisma.oAuthState.deleteMany({
      where: {
        state,
        userId: session.user.id,
        expiresAt: {
          gt: new Date(),
        },
      },
    });

    if (stateResult.count !== 1) {
      return NextResponse.json(
        { error: "Invalid, expired, or already used OAuth state." },
        { status: 403 },
      );
    }

    //Create a fresh OAuth client for this request
    const oauth2Client = createGoogleOAuthClient();

    //Exchange authorization code for tokens
    const { tokens } = await oauth2Client.getToken(code);

    if (!tokens.access_token) {
      throw new Error("Google did not return an access token.");
    }

    oauth2Client.setCredentials(tokens);

    //Fetch connected Gmail account profile
    const oauth2 = google.oauth2({
      version: "v2",
      auth: oauth2Client,
    });

    const { data: userInfo } = await oauth2.userinfo.get();

    const email = userInfo.email;

    if (!email || !userInfo.verified_email) {
      throw new Error("Unable to verify connected Google account.");
    }

    //Encrypt tokens before database storage
    const encryptedAccessToken = encryptToken(tokens.access_token);

    const encryptedRefreshToken = tokens.refresh_token
      ? encryptToken(tokens.refresh_token)
      : null;

    //Save Gmail connection
    await prisma.gmailConnection.upsert({
      where: {
        userId_email: {
          userId: session.user.id,
          email,
        },
      },

      update: {
        accessToken: encryptedAccessToken,

        // Preserve existing refresh token if Google does not return a new one.
        ...(encryptedRefreshToken
          ? { refreshToken: encryptedRefreshToken }
          : {}),

        accessTokenExpiresAt: tokens.expiry_date
          ? new Date(tokens.expiry_date)
          : null,

        scope: tokens.scope,
      },

      create: {
        userId: session.user.id,
        email,
        accessToken: encryptedAccessToken,
        refreshToken: encryptedRefreshToken,
        accessTokenExpiresAt: tokens.expiry_date
          ? new Date(tokens.expiry_date)
          : null,
        scope: tokens.scope,
      },
    });

    // 10. Redirect after successful connection
    return NextResponse.redirect(new URL("/?gmail=connected", request.url));
  } catch (error) {
    console.error("Gmail OAuth Callback Error:", error);

    return NextResponse.redirect(
      new URL("/?gmail=connection-failed", request.url),
    );
  }
}
