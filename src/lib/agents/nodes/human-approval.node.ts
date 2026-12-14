
import { MailPilotState } from "@/lib/agents/mailpilot.state";
import { interrupt } from "@langchain/langgraph";

export function humanApprovalNode(state: typeof MailPilotState.State) {
  const decision = interrupt({
    message: "Please review this email and approve or reject it.",
    subject: state.emailSubject,
    body: state.emailBody,
  }) as string;

  return {
    emailStatus: decision === "approve" ? "APPROVED" : "REJECTED",
  };
}

export function approvalRouting(state: typeof MailPilotState.State) {
  return state.emailStatus === "APPROVED"
    ? "approved"
    : "rejected";
}

export function approvedNode() {
  return {
    emailStatus: "APPROVED",
  };
}

export function rejectedNode() {
  return {
    emailStatus: "REJECTED",
  };
}
