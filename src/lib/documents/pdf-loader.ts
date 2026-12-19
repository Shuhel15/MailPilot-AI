import "server-only";

import { getPath } from "pdf-parse/worker";
import { PDFParse } from "pdf-parse";
import { Document } from "@langchain/core/documents";

PDFParse.setWorker(getPath());

type LoadPdfInput = {
  url: string;
  fileName: string;
};

export async function loadPdf({
  url,
  fileName,
}: LoadPdfInput): Promise<Document> {
  //Download PDF
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(
      `Failed to download PDF: ${fileName} | HTTP ${response.status}`
    );
  }

  //Convert to Buffer
  const arrayBuffer = await response.arrayBuffer();
  const buffer = Buffer.from(arrayBuffer);

  //Create PDF parser
  const parser = new PDFParse({
    data: buffer,
    useWorkerFetch: false,
    isEvalSupported: false,
  });

  try {
    //Extract PDF text
    const result = await parser.getText();

    const extractedText = result.text.trim();

    if (!extractedText) {
      throw new Error(`No readable text found in ${fileName}`);
    }

    //Return LangChain Document
    return new Document({
      pageContent: extractedText,
      metadata: {
        source: fileName,
        totalPages: result.total,
        fileType: "application/pdf",
      },
    });
  } finally {
    //Release resources
    await parser.destroy();
  }
}
