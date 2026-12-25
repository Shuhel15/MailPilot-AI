
import { MailPilotState } from "@/lib/agents/mailpilot.state";
import { prisma } from "@/lib/prisma";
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

  //Atomically claim this email workflow
  const claim = await prisma.emailDelivery.createMany({
    data: [
      {
        userId: state.userId,
        threadId: state.threadId,
        recipientEmail: state.recipientEmail,
        subject: state.emailSubject,
        body: state.emailBody,
        status: "SENDING",
      },
    ],
    skipDuplicates: true,
  });

  // Another request has already claimed this workflow
  if (claim.count !== 1) {
    throw new Error(
      "This email has already been processed or is currently being sent."
    );
  }

  try {
    //Get authenticated Gmail client
    const { oauth2Client, gmailEmail } = await getGmailClient(
      state.userId
    );

    //Verify selected documents belong to this user
    const documents = await getAttachmentDocuments(
      state.userId,
      state.attachmentDocumentIds
    );

    //Download PDF attachments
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

    //Save successful delivery
    await prisma.emailDelivery.update({
      where: {
        threadId: state.threadId,
      },
      data: {
        status: "SENT",
        providerMessageId: response.data.id,
      },
    });

    console.log("Email successfully sent!");
    console.log("Connected Gmail:", gmailEmail);
    console.log("Gmail Message ID:", response.data.id);

    return {
      emailStatus: "SENT",
    };
  } catch (error) {
    //Record failure without deleting the claim
    await prisma.emailDelivery.update({
      where: {
        threadId: state.threadId,
      },
      data: {
        status: "FAILED",
        errorMessage:
          error instanceof Error
            ? error.message.slice(0, 2000)
            : "Unknown email sending error",
      },
    });

    throw error;
  }
}
