import { Annotation } from "@langchain/langgraph";

export const MailPilotState = Annotation.Root({
  threadId: Annotation<string>(),
  userId: Annotation<string>(),
  recipientEmail: Annotation<string>(),
  emailDescription: Annotation<string>(),
  documentsInformation: Annotation<string>(),
  attachmentDocumentIds: Annotation<string[]>(),
  emailSubject: Annotation<string>(),
  emailBody: Annotation<string>(),
  emailStatus: Annotation<string>(),
  sources: Annotation<unknown[]>(),
});