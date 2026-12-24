
import { MailPilotState } from "@/lib/agents/mailpilot.state";
import { interrupt } from "@langchain/langgraph";

type ApprovalDecision = {
  decision: "approve" | "reject";
  subject?: string;
  body?: string;
};

export function humanApprovalNode(
  state: typeof MailPilotState.State
) {
  const approval = interrupt({
    message: "Please review this email and approve or reject it.",
    subject: state.emailSubject,
    body: state.emailBody,
  }) as ApprovalDecision;

  if (approval.decision === "reject") {
    return {
      emailStatus: "REJECTED",
    };
  }

  if (
    !approval.subject?.trim() ||
    !approval.body?.trim()
  ) {
    throw new Error("Approved email subject and body cannot be empty.");
  }

  return {
    emailSubject: approval.subject,
    emailBody: approval.body,
    emailStatus: "APPROVED",
  };
}

export function approvalRouting(
  state: typeof MailPilotState.State
) {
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
