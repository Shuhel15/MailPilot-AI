
import { MailPilotState } from "@/lib/agents/mailpilot.state";
import { getGmailClient } from "@/lib/google/get-gmail-client";
import {
  getAttachmentDocuments,
  downloadAttachmentDocuments,
} from "@/lib/documents/get-attachment-documents";
import { createMimeMessage } from "@/lib/google/create-mime-message";
import { google } from "googleapis";

export async function gmailSenderNode(
  state: typeof MailPilotState.State
) {
  if (state.emailStatus !== "APPROVED") {
    throw new Error("Email is not approved!");
  }

  //Get authenticated Gmail client
  const { oauth2Client, gmailEmail } = await getGmailClient(
    state.userId
  );

  //Verify selected documents belong to this user
  const documents = await getAttachmentDocuments(
    state.userId,
    state.attachmentDocumentIds
  );

  //Download actual PDF attachments
  const attachments = await downloadAttachmentDocuments(documents);

  //Create Gmail API client
  const gmail = google.gmail({
    version: "v1",
    auth: oauth2Client,
  });

  //Convert email into MIME format
  const raw = createMimeMessage({
    to: state.recipientEmail,
    subject: state.emailSubject,
    body: state.emailBody,
    attachments,
  });

  //Send email through Gmail
  const response = await gmail.users.messages.send({
    userId: "me",
    requestBody: {
      raw,
    },
  });

  if (!response.data.id) {
    throw new Error("Gmail did not return a message ID.");
  }

  console.log("Email successfully sent!");
  console.log("Connected Gmail:", gmailEmail);
  console.log("Gmail Message ID:", response.data.id);

  return {
    emailStatus: "SENT",
  };
}
