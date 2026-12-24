
type EmailAttachment = {
  fileName: string;
  buffer: Buffer;
  mimeType: string;
};

type CreateMimeMessageInput = {
  to: string;
  subject: string;
  body: string;
  attachments: EmailAttachment[];
};

function encodeBase64(buffer: Buffer) {
  return buffer.toString("base64").replace(/.{1,76}/g, "$&\r\n");
}

export function createMimeMessage({
  to,
  subject,
  body,
  attachments,
}: CreateMimeMessageInput) {
  const boundary = `mailpilot_${Date.now()}`;

  // Prevent header injection
  const safeTo = to.replace(/[\r\n]/g, "");
  const safeSubject = Buffer.from(subject, "utf-8").toString("base64");

  const parts = [
    `To: ${safeTo}`,
    `Subject: =?UTF-8?B?${safeSubject}?=`,
    "MIME-Version: 1.0",
    `Content-Type: multipart/mixed; boundary="${boundary}"`,
    "",
    `--${boundary}`,
    'Content-Type: text/plain; charset="UTF-8"',
    "Content-Transfer-Encoding: 8bit",
    "",
    body,
  ];

  for (const attachment of attachments) {
    const encodedFileName = encodeURIComponent(attachment.fileName);

    parts.push(
      `--${boundary}`,
      `Content-Type: ${attachment.mimeType}; name*=UTF-8''${encodedFileName}`,
      "Content-Transfer-Encoding: base64",
      `Content-Disposition: attachment; filename*=UTF-8''${encodedFileName}`,
      "",
      encodeBase64(attachment.buffer)
    );
  }

  parts.push(`--${boundary}--`);

  const mimeMessage = parts.join("\r\n");

  return Buffer.from(mimeMessage, "utf-8")
    .toString("base64url");
}
