
import "server-only";

import { google } from "googleapis";

export function createGoogleOAuthClient() {
  return new google.auth.OAuth2(
    process.env.AUTH_GOOGLE_ID,
    process.env.AUTH_GOOGLE_SECRET,
    process.env.GOOGLE_REDIRECT_URI
  );
}

export const gmailScopes = [
  "https://www.googleapis.com/auth/gmail.send",
];

export const googleIdentityScopes = [
  "openid",
  "email",
  "profile",
];
