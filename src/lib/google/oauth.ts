import { google } from "googleapis";

export const oauth2Client = new google.auth.OAuth2(
  process.env.AUTH_GOOGLE_ID,
  process.env.AUTH_GOOGLE_SECRET,
  process.env.GOOGLE_REDIRECT_URI,
);

// Gmail sending permission
export const gmailScopes = ["https://www.googleapis.com/auth/gmail.send"];

// Google Login identity permissions
export const googleLoginScopes = ["openid", "email", "profile"];
