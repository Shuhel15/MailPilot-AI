import { MailPilotState } from "@/lib/agents/mailpilot.state";

export async function emailGeneratorNode(state: typeof MailPilotState.State) {
  console.log("Generating email for:", state.recipientEmail);

  return {
    emailSubject: "Professional Email from MailPilot",
    emailBody: `Hello,
    
    I am contacting you at ${state.recipientEmail}.
    
    Best regards,
    MailPilot AI`,
  };
}
