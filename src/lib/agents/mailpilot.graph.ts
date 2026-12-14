
import {
  StateGraph,
  START,
  END,
  MemorySaver,
} from "@langchain/langgraph";

import { MailPilotState } from "@/lib/agents/mailpilot.state";
import { emailGeneratorNode } from "@/lib/agents/nodes/email-generator.node";

import {
  emailRouting,
  reviewEmailNode,
  needsRevisionNode,
} from "@/lib/agents/nodes/email-routing.nodes";

import {
  approvalRouting,
  approvedNode,
  humanApprovalNode,
  rejectedNode,
} from "@/lib/agents/nodes/human-approval.node";

import { gmailSenderNode } from "@/lib/agents/nodes/gmail-sender.node";

const graph = new StateGraph(MailPilotState)
  .addNode("emailGenerator", emailGeneratorNode)
  .addNode("reviewEmail", reviewEmailNode)
  .addNode("needsRevision", needsRevisionNode)
  .addNode("humanApproval", humanApprovalNode)
  .addNode("approved", approvedNode)
  .addNode("rejected", rejectedNode)
  .addNode("gmailSender", gmailSenderNode)

  .addEdge(START, "emailGenerator")

  .addConditionalEdges("emailGenerator", emailRouting, {
    valid: "reviewEmail",
    invalid: "needsRevision",
  })

  .addEdge("reviewEmail", "humanApproval")

  .addConditionalEdges("humanApproval", approvalRouting, {
    approved: "approved",
    rejected: "rejected",
  })

  .addEdge("approved", "gmailSender")
  .addEdge("gmailSender", END)
  .addEdge("rejected", END)
  .addEdge("needsRevision", END);

const checkpointer = new MemorySaver();

export const mailpilotGraph = graph.compile({ checkpointer });
