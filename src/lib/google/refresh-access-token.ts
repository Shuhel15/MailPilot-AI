
import "server-only";

import { createGoogleOAuthClient } from "@/lib/google/oauth";
import { prisma } from "@/lib/prisma";
import { decryptToken, encryptToken } from "@/lib/encryption";

export async function refreshAccessToken(
  connectionId: string
) {
  //Find Gmail connection
  const connection = await prisma.gmailConnection.findUnique({
    where: {
      id: connectionId,
    },
  });

  if (!connection) {
    throw new Error("Gmail connection not found.");
  }

  if (!connection.refreshToken) {
    throw new Error("Refresh token is missing. Reconnect Gmail.");
  }

  //Decrypt stored refresh token
  const refreshToken = decryptToken(connection.refreshToken);

  //Create fresh OAuth client
  const oauth2Client = createGoogleOAuthClient();

  oauth2Client.setCredentials({
    refresh_token: refreshToken,
  });

  //Request a new access token
  const { credentials } = await oauth2Client.refreshAccessToken();

  if (!credentials.access_token) {
    throw new Error("Google did not return a new access token.");
  }

  //Encrypt new access token
  const encryptedAccessToken = encryptToken(
    credentials.access_token
  );

  //Save updated access token
  await prisma.gmailConnection.update({
    where: {
      id: connectionId,
    },
    data: {
      accessToken: encryptedAccessToken,
      accessTokenExpiresAt: credentials.expiry_date
        ? new Date(credentials.expiry_date)
        : null,
    },
  });

  return credentials.access_token;
}
