
import { Annotation } from "@langchain/langgraph";

export const MailPilotState = Annotation.Root({
  recipientEmail: Annotation<string>(),

  emailDescription: Annotation<string>(),

  documentsInformation: Annotation<string>(),

  emailSubject: Annotation<string>(),

  emailBody: Annotation<string>(),
  emailStatus: Annotation<string>(),
});
