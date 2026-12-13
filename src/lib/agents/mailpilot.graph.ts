import { StateGraph, START, END } from "@langchain/langgraph";
import {MemorySaver} from "@langchain/langgraph";
import { MailPilotState } from "@/lib/agents/mailpilot.state";
import { emailGeneratorNode } from "@/lib/agents/nodes/email-generator.node";
import {
  emailRouting,
  reviewEmailNode,
  needsRevisionNode,
} from "@/lib/agents/nodes/email-routing.nodes";

const graph = new StateGraph(MailPilotState)

  //Register node
  .addNode("emailGenerator", emailGeneratorNode)
  .addNode("reviewEmail", reviewEmailNode)
  .addNode("needsRevision", needsRevisionNode)

  //Connect START to Node
  .addEdge(START, "emailGenerator")

  //Conditional edge
  .addConditionalEdges("emailGenerator", emailRouting, {
    valid: "reviewEmail",
    invalid: "needsRevision",
  })

  //Connect Node to END
  .addEdge("reviewEmail", END)
  .addEdge("needsRevision",END)

const checkpointer = new MemorySaver();

//Compile Graph
export const mailpilotGraph = graph.compile({checkpointer});
