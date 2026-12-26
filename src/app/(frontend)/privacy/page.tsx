
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | MailPilot",
  description: "Learn how MailPilot collects, uses, and protects your information.",
};

const sections = [
  {
    title: "1. Information We Collect",
    content: [
      "Account information such as your name, email address, and profile image when you sign in using Google.",
      "Uploaded documents, including resumes and other files you choose to store in MailPilot.",
      "Email information you provide, including recipient addresses, email descriptions, generated subjects, and email content.",
      "Technical information required to operate, secure, and troubleshoot the service.",
    ],
  },
  {
    title: "2. Google Account and Gmail Access",
    content: [
      "MailPilot uses Google OAuth to authenticate users and connect Gmail accounts.",
      "When you connect Gmail, MailPilot requests permission to send emails using the Gmail API.",
      "MailPilot does not request permission to read your Gmail inbox through its current Gmail sending integration.",
      "You can revoke MailPilot's Google account access through your Google Account settings.",
    ],
  },
  {
    title: "3. Uploaded Documents and AI Processing",
    content: [
      "Documents you upload are stored using Cloudinary.",
      "Document text may be extracted, divided into chunks, and stored with vector embeddings in our PostgreSQL database to support retrieval-augmented generation (RAG).",
      "MailPilot uses Google's Gemini AI services to process relevant document information and generate personalized email drafts.",
      "Information sent to AI services may include relevant document content and the email instructions you provide.",
    ],
  },
  {
    title: "4. Email Sending and Approval",
    content: [
      "MailPilot generates email drafts based on your instructions and relevant uploaded documents.",
      "You can review and edit the generated email before approving it.",
      "An email is sent through Gmail only after you approve the sending action.",
      "MailPilot may store email delivery information, including recipient address, subject, message content, delivery status, and provider message identifier.",
    ],
  },
  {
    title: "5. How We Use Your Information",
    content: [
      "To provide authentication and account management.",
      "To store and retrieve your uploaded documents.",
      "To generate relevant email drafts using AI.",
      "To send emails after your approval.",
      "To maintain security, prevent duplicate email deliveries, and troubleshoot errors.",
    ],
  },
  {
    title: "6. Third-Party Services",
    content: [
      "Google: Authentication and Gmail API email delivery.",
      "Google Gemini: AI-powered email generation and embeddings.",
      "Cloudinary: Document storage.",
      "Neon PostgreSQL: Application data and document information storage.",
      "Vercel: Application hosting and deployment.",
      "These providers process information as necessary to provide their respective services and are subject to their own privacy policies and terms.",
    ],
  },
  {
    title: "7. Data Security and Retention",
    content: [
      "We use security measures such as encrypted storage of Google OAuth tokens and access-controlled application data.",
      "No online service can guarantee absolute security.",
      "Information is retained for as long as necessary to operate the service, maintain records, meet legal obligations, and resolve disputes.",
      "Deleting an uploaded document removes it through the document deletion functionality. Related backups or records may remain for a limited period where applicable.",
    ],
  },
  {
    title: "8. Your Choices",
    content: [
      "You can choose which documents to upload and which documents to use as email attachments.",
      "You can review and edit generated emails before sending.",
      "You can delete uploaded documents through the application.",
      "You can revoke Google OAuth access at any time through your Google Account.",
      "For account or personal data deletion requests, contact us using the email address below.",
    ],
  },
  {
    title: "9. Changes to This Policy",
    content: [
      "We may update this Privacy Policy when our services or practices change. The latest version will be published on this page with an updated date.",
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen bg-[#171717] px-5 py-16 text-white sm:px-8">
      <article className="mx-auto max-w-3xl">
        <p className="mb-3 text-sm font-semibold tracking-widest text-[#c8a878]">
          MAILPILOT
        </p>

        <h1 className="text-3xl font-bold sm:text-4xl">
          Privacy Policy
        </h1>

        <p className="mt-3 text-sm text-neutral-400">
          Last updated: December 26, 2026
        </p>

        <p className="mt-8 leading-7 text-neutral-300">
          Your privacy matters to us. This Privacy Policy explains how
          MailPilot collects, uses, stores, and protects information
          when you use our AI-powered email automation service.
        </p>

        <div className="mt-10 space-y-9">
          {sections.map((section) => (
            <section key={section.title}>
              <h2 className="mb-3 text-lg font-semibold text-white">
                {section.title}
              </h2>

              <ul className="list-disc space-y-2 pl-5 text-sm leading-7 text-neutral-300">
                {section.content.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>
          ))}
        </div>

        <section className="mt-10 border-t border-[#303030] pt-8">
          <h2 className="text-lg font-semibold">10. Contact Us</h2>
          <p className="mt-3 text-sm leading-7 text-neutral-300">
            If you have questions about this Privacy Policy or your
            personal information, contact us at:
          </p>
          <p className="mt-2 text-sm text-[#c8a878]">
            shuhelahmed2531@gmai.com
          </p>
        </section>
      </article>
    </main>
  );
}
