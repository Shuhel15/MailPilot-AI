import {NextResponse} from 'next/server';
import { mailpilotGraph } from '@/lib/agents/mailpilot.graph';

export async function GET(){
  try{
    const config = {
      configurable:{
        thread_id: "mailpilot-test-001",
      }
    }
    const result = await mailpilotGraph.invoke({
      recipientEmail: "hr@company.com",
      emailDescription: "Job application",
      documentsInformation: "Frontend Developer with React and Nextjs experience.",
      emailSubject: "",
      emailBody: "",
      emailStatus: "",
    },
  config)

  const savedState = await mailpilotGraph.getState(config)
    return NextResponse.json({
      success: true,
      result,
      savedState: savedState.values
    })
  }catch(error){
    console.error("Graph Execution Error:", error);

    return NextResponse.json({
      success: false,
      message: "Graph execution failed."
    },
  {status: 500})
  }
}