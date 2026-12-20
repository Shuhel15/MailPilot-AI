
import { NextRequest, NextResponse } from "next/server";
import type { UploadApiResponse } from "cloudinary";

import { auth } from "@/lib/auth";
import { cloudinary } from "@/lib/cloudinary";
import { prisma } from "@/lib/prisma";
import { processPdfDocument } from "@/lib/documents/process-document";

const MAX_FILE_SIZE = 10 * 1024 * 1024;

const ALLOWED_TYPES = [
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
];

export async function POST(request: NextRequest) {
  try {
    // 1. Authenticate user
    const session = await auth();
    const userId = session?.user?.id;

    if (!userId) {
      return NextResponse.json(
        { success: false, error: "Unauthorized" },
        { status: 401 },
      );
    }

    // 2. Get uploaded file
    const formData = await request.formData();
    const file = formData.get("file");

    if (!(file instanceof File)) {
      return NextResponse.json(
        { success: false, error: "Please select a file." },
        { status: 400 },
      );
    }

    // 3. Validate file type
    if (!ALLOWED_TYPES.includes(file.type)) {
      return NextResponse.json(
        { success: false, error: "Only PDF, DOC and DOCX files are allowed." },
        { status: 400 },
      );
    }

    // 4. Validate file size
    if (file.size > MAX_FILE_SIZE) {
      return NextResponse.json(
        { success: false, error: "File size must be less than 10 MB." },
        { status: 400 },
      );
    }

    // 5. Convert file to buffer
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    // 6. Upload to Cloudinary
    const result = await new Promise<UploadApiResponse>(
      (resolve, reject) => {
        const uploadStream = cloudinary.uploader.upload_stream(
          {
            folder: "mailpilot/documents",
            resource_type: "raw",
            public_id: `${userId}/${crypto.randomUUID()}-${file.name}`,
          },
          (error, result) => {
            if (error) {
              reject(error);
              return;
            }

            if (!result) {
              reject(new Error("Cloudinary returned no upload result."));
              return;
            }

            resolve(result);
          },
        );

        uploadStream.end(buffer);
      },
    );

    // 7. Save document metadata
    const document = await prisma.document.create({
      data: {
        userId,
        fileName: file.name,
        publicId: result.public_id,
        resourceType: result.resource_type,
        format: result.format ?? null,
        sizeBytes: result.bytes,
      },
    });
    console.log("DOCUMENT UPLOADED:", document.id);

    // 8. Automatically process PDF files
    let processingResult = null;
    

    if (file.type === "application/pdf") {
          console.log("PDF PROCESSING STARTED:", document.id);

      processingResult = await processPdfDocument(
        document.id,
        userId,
      );
      console.log("PDF PROCESSING COMPLETED:", processingResult);
    }

    // 9. Return success response
    return NextResponse.json(
      {
        success: true,
        message: processingResult
          ? "Document uploaded and processed successfully."
          : "Document uploaded successfully. Text extraction is currently supported for PDF files.",
        document,
        processing: processingResult
          ? {
              status: "COMPLETED",
              totalChunks: processingResult.totalChunks,
            }
          : {
              status: "NOT_SUPPORTED",
            },
      },
      { status: 201 },
    );
  } catch (error) {
    console.error("Document upload error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Document upload or processing failed.",
      },
      { status: 500 },
    );
  }
}
