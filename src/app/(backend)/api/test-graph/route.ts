import {NextResponse} from 'next/server';
import { mailpilotGraph } from '@/lib/agents/mailpilot.graph';

export async function GET(){
  try{
    const result = await mailpilotGraph.invoke({
      recipientEmail: "hr@company.com",
      emailDescription: "Job application",
      documentsInformation: "Frontend Developer with React and Nextjs experience.",
      emailSubject: "",
      emailBody: "",
      emailStatus: "",
    })

    return NextResponse.json({
      success: true,
      result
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