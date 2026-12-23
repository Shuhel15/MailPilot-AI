
import { MailPilotState } from "@/lib/agents/mailpilot.state";
import { generateEmailWithRAG } from "@/lib/agents/rag-email-chain";

export async function emailGeneratorNode(
  state: typeof MailPilotState.State
) {
  console.log(
    "Generating personalized email for:",
    state.recipientEmail
  );

  const { emailDraft, retrievedChunks } =
    await generateEmailWithRAG({
      userId: state.userId,
      recipientEmail: state.recipientEmail,
      emailDescription: state.emailDescription,
    });

  return {
    emailSubject: emailDraft.subject,
    emailBody: emailDraft.body,
    sources: retrievedChunks,
  };
}
