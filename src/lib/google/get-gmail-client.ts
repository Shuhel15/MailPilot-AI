
import "server-only";

import { prisma } from "@/lib/prisma";
import { decryptToken } from "@/lib/encryption";
import { createGoogleOAuthClient } from "@/lib/google/oauth";
import { refreshAccessToken } from "@/lib/google/refresh-access-token";

export async function getGmailClient(userId: string) {
  //Find the user's Gmail connection
  const connection = await prisma.gmailConnection.findFirst({
    where: {
      userId,
    },
    orderBy: {
      updatedAt: "desc",
    },
  });

  if (!connection) {
    throw new Error(
      "Gmail is not connected. Please connect your Gmail account."
    );
  }

  //Create Google OAuth client
  const oauth2Client = createGoogleOAuthClient();

  //Check whether access token is missing or expiring soon
  const shouldRefresh =
    !connection.accessToken ||
    !connection.accessTokenExpiresAt ||
    connection.accessTokenExpiresAt.getTime() <=
      Date.now() + 60_000;

  let accessToken: string;

  if (shouldRefresh) {
    //Refresh expired or missing access token
    accessToken = await refreshAccessToken(connection.id);
  } else {
    //Decrypt existing access token
    accessToken = decryptToken(connection.accessToken!);
  }

  //Set credentials on OAuth client
  oauth2Client.setCredentials({
    access_token: accessToken,
  });

  return {
    oauth2Client,
    gmailEmail: connection.email,
  };
}
