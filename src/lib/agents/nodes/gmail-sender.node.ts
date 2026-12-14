import { MailPilotState } from "@/lib/agents/mailpilot.state";

export function gmailSenderNode(state: typeof MailPilotState.State) {
  if (state.emailStatus !== "APPROVED") {
    throw new Error("Email is not approved!");
  }

  console.log("Gmail Sender Node executed!");

  console.log("Recipient Email:", state.recipientEmail);
  console.log("Subject:", state.emailSubject);

  return {
    emailStatus: "READY_TO_SEND",
  };
}
