import { MailPilotState } from "@/lib/agents/mailpilot.state";

//Decides which path shoul execute
export async function emailRouting(state: typeof MailPilotState.State) {
  if (state.emailBody.trim().length > 20) {
    return "valid";
  }

  return "invalid";
}

//Run when email is valid
export function reviewEmailNode() {
  console.log("Email is ready for preview.");

  return {
    emailStatus:"READY_FOR_PREVIEW",
  }
}

//Runs when email needs revision
export function needsRevisionNode(){
  console.log("Email needs revision.");

  return{
    emailStatus:"NEEDS_REVISION",
  }
}
