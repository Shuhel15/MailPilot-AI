"use client";

import { useCallback, useEffect, useState } from "react";
import { signOut } from "next-auth/react";
import {
  Mail,
  Bot,
  FileText,
  Upload,
  AlertCircle,
  LogOut,
  Sparkles,
  Paperclip,
  CheckCircle2,
  LoaderCircle,
  Trash2,
  Loader2,
  RefreshCcw,
} from "lucide-react";
import toast from "react-hot-toast";
import Image from "next/image";
import { motion } from "motion/react";

type AgentWorkspaceProps = {
  user: {
    name: string;
    email: string;
    image: string | null;
  };
  connectedGmail: string | null;
};

type Document = {
  id: string;
  fileName: string;
  format: string | null;
  sizeBytes: number;
  createdAt: string;
};

type GeneratedEmail = {
  subject: string;
  body: string;
};

type GenerateEmailResponse = {
  success: boolean;
  message?: string;
  error?: string;
  email?: GeneratedEmail;
  sources?: unknown[];
  threadId?: string;
  emailStatus?: string;
};

function formatFileSize(bytes: number) {
  if (bytes < 1024 * 1024) {
    return `${(bytes / 1024).toFixed(1)} KB`;
  }

  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export default function AgentWorkspace({
  user,
  connectedGmail,
}: AgentWorkspaceProps) {
  const [documents, setDocuments] = useState<Document[]>([]);
  const [recipient, setRecipient] = useState("");
  const [purpose, setPurpose] = useState("");

  const [isLoadingDocuments, setIsLoadingDocuments] = useState(true);
  const [isSending, setIsSending] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [deletingDocumentId, setDeletingDocumentId] = useState<string | null>(
    null,
  );

  const [uploadError, setUploadError] = useState("");
  const [uploadSuccess, setUploadSuccess] = useState("");

  const [isGenerating, setIsGenerating] = useState(false);
  const [generationError, setGenerationError] = useState("");
  const [emailDraft, setEmailDraft] = useState<GeneratedEmail | null>(null);
  const [sourceCount, setSourceCount] = useState(0);

  const [workflowThreadId, setWorkflowThreadId] = useState<string | null>(null);

  const [emailStatus, setEmailStatus] = useState<
    "DRAFT" | "APPROVED" | "REJECTED" | "READY_TO_SEND" | "SENT"
  >("DRAFT");

  const [selectedDocumentIds, setSelectedDocumentIds] = useState<string[]>([]);

  // Fetch saved documents from PostgreSQL
  const fetchDocuments = useCallback(async () => {
    try {
      const response = await fetch("/api/documents", {
        cache: "no-store",
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Failed to fetch documents.");
      }

      setDocuments(result.documents);
    } catch (error) {
      console.error("Fetch documents error:", error);

      setUploadError(
        error instanceof Error ? error.message : "Failed to fetch documents.",
      );
    } finally {
      setIsLoadingDocuments(false);
    }
  }, []);

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      void fetchDocuments();
    }, 0);

    return () => clearTimeout(timeoutId);
  }, [fetchDocuments]);

  // Upload selected files to Cloudinary through API
  async function handleFiles(selectedFiles: FileList | null) {
    if (!selectedFiles || selectedFiles.length === 0) return;

    const files = Array.from(selectedFiles);

    setIsUploading(true);
    setUploadError("");
    setUploadSuccess("");

    let uploadedCount = 0;
    const errors: string[] = [];

    try {
      for (const file of files) {
        const formData = new FormData();
        formData.append("file", file);

        try {
          const response = await fetch("/api/documents/upload", {
            method: "POST",
            body: formData,
          });

          const result = await response.json();

          if (!response.ok) {
            throw new Error(result.error || `Failed to upload ${file.name}.`);
          }

          uploadedCount++;
        } catch (error) {
          errors.push(
            error instanceof Error
              ? `${file.name}: ${error.message}`
              : `${file.name}: Upload failed.`,
          );
        }
      }

      // Refresh document list after upload attempts
      await fetchDocuments();

      if (uploadedCount > 0) {
        setUploadSuccess(
          `${uploadedCount} document${uploadedCount > 1 ? "s" : ""} uploaded successfully.`,
        );
      }

      if (errors.length > 0) {
        setUploadError(errors.join("\n"));
      }
    } finally {
      setIsUploading(false);
    }
  }

  // Generate email using AI
  async function handleGenerateEmail() {
    setWorkflowThreadId(null);
    // Validate recipient
    if (!recipient.trim()) {
      setGenerationError("Please enter recipient email.");
      return;
    }

    // Validate email format
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(recipient.trim())) {
      setGenerationError("Please enter a valid email address.");
      return;
    }

    // Validate purpose
    if (!purpose.trim()) {
      setGenerationError("Please describe the purpose of your email.");
      return;
    }

    setWorkflowThreadId(null);
    setIsGenerating(true);
    setGenerationError("");
    setEmailDraft(null);
    setSourceCount(0);

    try {
      const response = await fetch("/api/generate-email", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          recipientEmail: recipient.trim(),
          emailDescription: purpose.trim(),
          attachmentDocumentIds: selectedDocumentIds,
        }),
      });

      const result: GenerateEmailResponse = await response.json();

      if (!response.ok || !result.success || !result.email) {
        throw new Error(
          result.error ||
            result.message ||
            "Failed to generate email. Please try again.",
        );
      }

      setEmailDraft(result.email);
      setSourceCount(result.sources?.length ?? 0);
      setEmailStatus("DRAFT");
      setWorkflowThreadId(result.threadId ?? null);
    } catch (error) {
      console.error("Email generation error:", error);

      setGenerationError(
        error instanceof Error
          ? error.message
          : "Something went wrong while generating email.",
      );
    } finally {
      setIsGenerating(false);
    }
  }

  // Approve and send the generated email
  async function handleApproveEmail() {
    if (!emailDraft?.subject.trim() || !emailDraft?.body.trim()) {
      setGenerationError("Email subject and body cannot be empty.");
      return;
    }

    if (!workflowThreadId) {
      setGenerationError(
        "Workflow session not found. Please generate the email again.",
      );
      return;
    }

    if (isSending) return;

    setGenerationError("");
    setIsSending(true);

    try {
      const response = await fetch("/api/agent/approval", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          threadId: workflowThreadId,
          decision: "approve",
          subject: emailDraft.subject,
          body: emailDraft.body,
        }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Email sending failed.");
      }

      setEmailStatus(result.emailStatus);

      if (result.emailStatus === "SENT") {
        toast.success("Email sent successfully!");
      } else {
        toast.error(result.message || "Email was not sent.");
      }

      console.log("Graph approval result:", result);
    } catch (error) {
      console.error("Approval error:", error);

      const message =
        error instanceof Error ? error.message : "Failed to send email.";

      setGenerationError(message);
      toast.error(message);
    } finally {
      setIsSending(false);
    }
  }

  //Reject the generated email
  async function handleRejectEmail() {
    if (!workflowThreadId) {
      setGenerationError(
        "Workflow session not found. Please generate the email again.",
      );
      return;
    }

    setGenerationError("");

    try {
      const response = await fetch("/api/agent/approval", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          threadId: workflowThreadId,
          decision: "reject",
        }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Email rejection failed.");
      }

      setEmailDraft(null);
      setEmailStatus("REJECTED");
      setSourceCount(0);
      setWorkflowThreadId(null);

      console.log("Graph rejection result:", result);
    } catch (error) {
      console.error("Rejection error:", error);

      setGenerationError(
        error instanceof Error ? error.message : "Failed to reject email.",
      );
    }
  }

  // Delete document from Cloudinary and PostgreSQL
  async function handleDeleteDocument(document: Document) {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${document.fileName}"?`,
    );

    if (!confirmed) return;

    setDeletingDocumentId(document.id);
    setUploadError("");
    setUploadSuccess("");

    try {
      const response = await fetch(`/api/documents/${document.id}`, {
        method: "DELETE",
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Failed to delete document.");
      }

      // Remove deleted document from UI
      setDocuments((currentDocuments) =>
        currentDocuments.filter((item) => item.id !== document.id),
      );

      setUploadSuccess("Document deleted successfully.");
    } catch (error) {
      console.error("Delete document error:", error);

      setUploadError(
        error instanceof Error ? error.message : "Failed to delete document.",
      );
    } finally {
      setDeletingDocumentId(null);
    }
  }

  const inputClass =
    "w-full rounded-xl border border-[#333333] bg-[#171717] px-4 py-3.5 text-sm text-white placeholder:text-neutral-600 outline-none shadow-[inset_3px_3px_6px_#101010,inset_-3px_-3px_6px_#222222] transition-all duration-300 focus:border-neutral-500 focus:ring-2 focus:ring-white/5";

  const cardClass =
    "min-w-0 rounded-2xl border border-[#292929] bg-[#1b1b1b] p-4 shadow-[6px_6px_15px_#0e0e0e,-4px_-4px_12px_#202020] sm:p-6";

  return (
    <main className="min-h-[calc(100svh-8rem)] w-full min-w-0 bg-[#171717] py-6 text-white sm:py-8 lg:py-10">
      <div className="min-w-0">
        {/* Header */}
        <motion.header initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.5 }} className="mb-8 flex flex-col gap-5 border-b border-[#292929] pb-6 sm:mb-10 sm:flex-row sm:items-center sm:justify-between sm:pb-7">
          <div className="min-w-0">
            <p className="mb-1 text-[10px] font-bold tracking-[0.2em] text-neutral-600">
              MAILPILOT
            </p>
            <h1 className="text-2xl font-black tracking-tight sm:text-3xl">
              Mail<span className="text-neutral-500">Pilot.</span>
            </h1>

            <p className="mt-2 text-sm text-neutral-500">
              Your personal AI email workspace
            </p>
          </div>

          <div className="flex min-w-0 flex-wrap items-center gap-2 sm:gap-3">
            {user.image ? (
              <Image
                src={user.image}
                alt="Profile"
                width={40}
                height={40}
                className="h-10 w-10 rounded-full border-2 border-[#414141] object-cover"
              />
            ) : (
              <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#333333] bg-[#202020] text-sm font-bold text-white shadow-[inset_2px_2px_5px_#101010,inset_-2px_-2px_5px_#292929]">
                {user.name.charAt(0).toUpperCase()}
              </div>
            )}

            <div className="hidden sm:block">
              <p className="max-w-44 truncate text-sm font-semibold text-neutral-200">
                {user.name}
              </p>
              <p className="max-w-44 truncate text-xs text-neutral-500">
                {user.email}
              </p>
            </div>

            <a
              type="button"
              href="/api/google/connect"
              className="group flex min-h-10 items-center gap-2 rounded-xl border border-[#333333] bg-[#1b1b1b] px-3 py-2.5 text-xs font-semibold text-neutral-300 shadow-[4px_4px_8px_#0d0d0d,-3px_-3px_8px_#252525] transition-all hover:text-white active:scale-95 sm:px-4 sm:text-sm"
            >
              <RefreshCcw
                size={16}
                strokeWidth={3}
                className="transition-transform group-hover:scale-110 duration-300 ease-in-out"
              />
              <span className="hidden sm:inline">
                {connectedGmail ? "Reconnect Gmail" : "Connect Gmail"}
              </span>
              <span className="sm:hidden">Gmail</span>
            </a>

            <button
              type="button"
              onClick={() => signOut({ redirectTo: "/login" })}
              className="group flex min-h-10 items-center gap-2 rounded-xl border border-red-500/20 bg-red-500/6 px-3 py-2.5 text-xs font-semibold text-red-400 transition-all hover:bg-red-500/10 active:scale-95 sm:px-4 sm:text-sm"
            >
              <LogOut
                size={15}
                className="transition-transform group-hover:translate-x-0.5 duration-200"
              />
              Logout
            </button>
          </div>
        </motion.header>

        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.5, delay: 0.05 }} className="mb-7 flex flex-col">
          <span className="mb-3 w-fit inline-flex items-center gap-2 rounded-full border border-[#303030] bg-[#1c1c1c] px-3 py-1.5 text-[11px] font-semibold tracking-wider text-neutral-400 shadow-[inset_2px_2px_5px_#101010,inset_-2px_-2px_5px_#252525]">
            <Sparkles size={13} />
            AI WORKSPACE
          </span>

          <h2 className="text-2xl font-black tracking-tight sm:text-3xl">
            Welcome back, {user.name.split(" ")[0]}.
          </h2>

          <p className="mt-2 text-sm leading-6 text-neutral-500">
            Everything you need to create and manage intelligent emails.
          </p>
        </motion.div>

        {/* Gmail Status */}
        <motion.section initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.5 }} className={`${cardClass} mb-7 sm:mb-8`}>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#333333] bg-[#171717] text-neutral-300 shadow-[inset_3px_3px_6px_#101010,inset_-3px_-3px_6px_#222222]">
                <Mail size={22} />
              </div>

              <div className="min-w-0">
                <h3 className="font-bold text-white">Gmail Connection</h3>

                <p className="mt-1 break-all text-xs text-neutral-500 sm:text-sm">
                  {connectedGmail
                    ? `Connected account: ${connectedGmail}`
                    : "Connect your Gmail to send emails."}
                </p>
              </div>
            </div>

            <span
              className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-semibold ${
                connectedGmail
                  ? "border-green-500/20 bg-green-500/8 text-green-400"
                  : "border-[#383838] bg-[#202020] text-neutral-400"
              }`}
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  connectedGmail ? "bg-green-400" : "bg-neutral-500"
                }`}
              />
              {connectedGmail ? "Connected" : "Not Connected"}
            </span>
          </div>
        </motion.section>

        {/* Main Workspace */}
        <div className="grid w-full min-w-0 grid-cols-1 gap-5 md:gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
          {/* Documents */}
          <motion.section initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.12 }} transition={{ duration: 0.5 }} className={`${cardClass} self-start w-full`}>
            <div className="mb-6 flex items-start justify-between gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <FileText size={19} className="text-neutral-300" />
                  <h2 className="text-lg font-bold text-white sm:text-xl">
                    Your Documents
                  </h2>
                </div>

                <p className="mt-2 text-sm leading-6 text-neutral-500">
                  Upload your documents once. MailPilot will use your saved
                  documents when generating future emails.
                </p>
              </div>

              <span className="shrink-0 rounded-lg border border-[#333333] bg-[#171717] px-3 py-1.5 text-xs text-neutral-400">
                {documents.length} {documents.length === 1 ? "file" : "files"}
              </span>
            </div>

            {/* Upload Area */}
            <label
              className={`group flex flex-col items-center justify-center rounded-xl border border-dashed border-[#444444] bg-[#171717] px-4 py-8 text-center shadow-[inset_3px_3px_8px_#101010,inset_-3px_-3px_8px_#222222] transition-all duration-300 sm:px-5 sm:py-10 ${
                isUploading
                  ? "cursor-not-allowed opacity-60"
                  : "cursor-pointer hover:border-[#777777] hover:bg-[#1a1a1a]"
              }`}
            >
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-[#383838] bg-[#202020] text-neutral-300 shadow-[4px_4px_8px_#0d0d0d,-3px_-3px_8px_#252525] transition-transform group-hover:-translate-y-1">
                {isUploading ? (
                  <LoaderCircle size={23} className="animate-spin" />
                ) : (
                  <Upload size={23} />
                )}
              </div>

              <span className="text-sm font-bold text-neutral-200">
                {isUploading
                  ? "Uploading documents..."
                  : "Upload your documents"}
              </span>

              <span className="mt-2 text-xs text-neutral-500">
                PDF, DOC or DOCX · Multiple files supported
              </span>

              <span className="mt-4 rounded-lg border border-[#383838] bg-[#222222] px-4 py-2 text-xs font-semibold text-neutral-300 shadow-[2px_2px_5px_#0d0d0d,-2px_-2px_5px_#292929]">
                {isUploading ? "Please wait..." : "Browse Files"}
              </span>

              <input
                type="file"
                multiple
                accept=".pdf,.doc,.docx"
                disabled={isUploading}
                className="hidden"
                onChange={(event) => {
                  void handleFiles(event.target.files);
                  event.target.value = "";
                }}
              />
            </label>

            {/* Upload Feedback */}
            {uploadSuccess && (
              <div className="mt-4 flex items-start gap-2 rounded-xl border border-green-500/20 bg-green-500/5 p-3 text-sm text-green-400">
                <CheckCircle2 size={16} className="mt-0.5 shrink-0" />
                {uploadSuccess}
              </div>
            )}

            {uploadError && (
              <div className="mt-4 flex items-start gap-2 whitespace-pre-line rounded-xl border border-red-500/20 bg-red-500/5 p-3 text-sm text-red-400">
                <AlertCircle size={16} className="mt-0.5 shrink-0" />
                {uploadError}
              </div>
            )}

            {/* Saved Documents */}
            <div className="mt-7">
              <div className="mb-3 flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-semibold text-neutral-200">
                    Saved Documents
                  </h3>
                  <p className="mt-1 text-xs text-neutral-600">
                    Choose PDFs to use as context for your draft.
                  </p>
                </div>

                <span className="text-xs text-neutral-600">
                  {documents.length} saved
                </span>
              </div>

              {isLoadingDocuments ? (
                <div className="flex items-center justify-center gap-2 rounded-xl border border-[#303030] bg-[#171717] px-4 py-8 text-sm text-neutral-500">
                  <LoaderCircle size={16} className="animate-spin" />
                  Loading your documents...
                </div>
              ) : documents.length > 0 ? (
                <div className="max-h-87.5 space-y-3 overflow-y-auto pr-2 custom-scrollbar">
                  {" "}
                  {documents.map((document) => (
                    <div
                      key={document.id}
                      className="flex items-center justify-between gap-3 rounded-xl border border-[#303030] bg-[#171717] p-3 shadow-[inset_2px_2px_5px_#101010,inset_-2px_-2px_5px_#222222]"
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <input
                          type="checkbox"
                          checked={selectedDocumentIds.includes(document.id)}
                          disabled={
                            !document.fileName.toLowerCase().endsWith(".pdf")
                          }
                          onChange={(event) => {
                            setSelectedDocumentIds((current) =>
                              event.target.checked
                                ? [...current, document.id]
                                : current.filter((id) => id !== document.id),
                            );
                          }}
                          className="h-4 w-4 shrink-0 accent-white disabled:cursor-not-allowed"
                        />
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#333333] bg-[#202020] text-neutral-300">
                          <FileText size={18} />
                        </div>

                        <div className="min-w-0">
                          <p className="truncate text-sm font-semibold text-neutral-200">
                            {document.fileName}
                          </p>

                          <p className="mt-1 text-xs text-neutral-500">
                            {document.format?.toUpperCase() || "Document"}
                            {" · "}
                            {formatFileSize(document.sizeBytes)}
                          </p>
                        </div>
                      </div>

                      <div className="flex shrink-0 items-center gap-3">
                        <CheckCircle2 size={17} className="text-green-400" />

                        <button
                          type="button"
                          onClick={() => void handleDeleteDocument(document)}
                          disabled={deletingDocumentId !== null}
                          title="Delete document"
                          aria-label={`Delete ${document.fileName}`}
                          className="flex h-9 w-9 items-center justify-center rounded-lg border border-red-500/15 bg-red-500/5 text-red-400 transition-all hover:border-red-500/30 hover:bg-red-500/10 disabled:cursor-not-allowed disabled:opacity-40"
                        >
                          {deletingDocumentId === document.id ? (
                            <LoaderCircle size={16} className="animate-spin" />
                          ) : (
                            <Trash2 size={16} />
                          )}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="rounded-xl border border-[#303030] bg-[#171717] px-4 py-8 text-center shadow-[inset_3px_3px_7px_#101010,inset_-3px_-3px_7px_#222222]">
                  <FileText size={25} className="mx-auto text-neutral-600" />

                  <p className="mt-3 text-sm font-medium text-neutral-400">
                    No documents uploaded yet.
                  </p>

                  <p className="mt-1 text-xs text-neutral-600">
                    Upload a document to get started.
                  </p>
                </div>
              )}
            </div>

            <p className="mt-5 flex items-start gap-2 text-xs leading-5 text-neutral-600">
              <AlertCircle size={14} className="mt-0.5 shrink-0" />
              Your saved documents will remain available for future emails.
            </p>
          </motion.section>

          {/* Right Side */}
          <div className="space-y-6">
            {/* Email Details */}
            <motion.section initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.12 }} transition={{ duration: 0.5 }} className={cardClass}>
              <div className="flex items-start gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#333] bg-[#171717] text-neutral-300">
                  <Bot size={19} />
                </span>
                <div>
                  <h2 className="text-lg font-bold text-white sm:text-xl">
                    Compose an email
                  </h2>
                  <p className="mt-1 text-xs text-neutral-500">
                    Tell MailPilot who it’s for and what you need.
                  </p>
                </div>
              </div>

              <div className="mt-6 space-y-5">
                <div>
                  <label
                    htmlFor="recipient-email"
                    className="mb-2 block text-sm font-semibold text-neutral-300"
                  >
                    Recipient Email
                  </label>

                  <input
                    id="recipient-email"
                    type="email"
                    value={recipient}
                    onChange={(event) => setRecipient(event.target.value)}
                    placeholder="recipient@example.com"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label
                    htmlFor="email-purpose"
                    className="mb-2 block text-sm font-semibold text-neutral-300"
                  >
                    Email Purpose / Description
                  </label>

                  <textarea
                    id="email-purpose"
                    value={purpose}
                    onChange={(event) => setPurpose(event.target.value)}
                    rows={5}
                    placeholder="Explain why you want to send this email. For example: I want to apply for a Full Stack Developer position..."
                    className={`${inputClass} resize-none`}
                  />
                </div>
              </div>

              <button
                type="button"
                onClick={() => void handleGenerateEmail()}
                disabled={isGenerating || !recipient.trim() || !purpose.trim()}
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl border border-[#383838] bg-[#252525] py-3.5 text-sm font-bold text-neutral-200 shadow-[inset_3px_3px_6px_#101010,inset_-3px_-3px_6px_#303030] transition-all hover:bg-[#303030] disabled:cursor-not-allowed disabled:opacity-50"
              >
                {isGenerating ? (
                  <>
                    <LoaderCircle size={16} className="animate-spin" />
                    Generating Email...
                  </>
                ) : (
                  <>
                    <Sparkles size={16} />
                    Generate Email
                  </>
                )}
              </button>

              {generationError && (
                <div className="mt-4 flex items-start gap-2 rounded-xl border border-red-500/20 bg-red-500/5 p-3 text-sm text-red-400">
                  <AlertCircle size={16} className="mt-0.5 shrink-0" />
                  {generationError}
                </div>
              )}
            </motion.section>

            {/* Email Preview */}

            <motion.section initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.12 }} transition={{ duration: 0.5, delay: 0.08 }} className={cardClass}>
              <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <Paperclip size={18} className="text-neutral-300" />
                    <h2 className="text-lg font-bold text-white sm:text-xl">
                      Email Preview
                    </h2>
                  </div>

                  <p className="mt-2 text-sm text-neutral-500">
                    Review and edit your email before sending.
                  </p>
                </div>

                <span
                  className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-semibold ${
                    emailDraft
                      ? "border-green-500/20 bg-green-500/[0.07] text-green-400"
                      : "border-[#383838] bg-[#202020] text-neutral-400"
                  }`}
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${isGenerating ? "animate-pulse" : ""} ${
                      emailDraft ? "bg-green-400" : "bg-neutral-500"
                    }`}
                  />
                  {isGenerating
                    ? "Generating draft"
                    : emailDraft
                      ? "Ready for review"
                      : "Ready to generate"}
                </span>
              </div>

              <div className="space-y-5 rounded-xl border border-[#303030] bg-[#171717] p-4 shadow-[inset_3px_3px_7px_#101010,inset_-3px_-3px_7px_#222222]">
                {/* Recipient */}
                <div>
                  <p className="text-xs font-bold tracking-wider text-neutral-600">
                    TO
                  </p>

                  <p className="mt-2 break-all text-sm text-neutral-300">
                    {recipient || "Recipient email will appear here"}
                  </p>
                </div>

                {/* Editable Subject */}
                <div className="border-t border-[#303030] pt-4">
                  <label
                    htmlFor="email-subject"
                    className="text-xs font-bold tracking-wider text-neutral-600"
                  >
                    SUBJECT
                  </label>

                  <input
                    id="email-subject"
                    type="text"
                    value={emailDraft?.subject ?? ""}
                    onChange={(e) =>
                      setEmailDraft((prev) =>
                        prev ? { ...prev, subject: e.target.value } : prev,
                      )
                    }
                    disabled={!emailDraft}
                    placeholder="Generated email subject will appear here."
                    className="mt-2 w-full rounded-lg border border-[#303030] bg-[#202020] px-3 py-3 text-sm text-neutral-200 outline-none transition focus:border-neutral-500 focus:ring-2 focus:ring-white/5 disabled:cursor-not-allowed disabled:opacity-50"
                  />
                </div>

                {/* Editable Body */}
                <div className="border-t border-[#303030] pt-4">
                  <label
                    htmlFor="email-body"
                    className="text-xs font-bold tracking-wider text-neutral-600"
                  >
                    BODY
                  </label>

                  <textarea
                    id="email-body"
                    value={emailDraft?.body ?? ""}
                    onChange={(e) =>
                      setEmailDraft((prev) =>
                        prev ? { ...prev, body: e.target.value } : prev,
                      )
                    }
                    disabled={!emailDraft}
                    rows={12}
                    placeholder="Your generated email will appear here."
                    className="mt-2 w-full resize-y rounded-lg border border-[#303030] bg-[#202020] px-3 py-3 text-sm leading-7 text-neutral-300 outline-none transition focus:border-neutral-500 focus:ring-2 focus:ring-white/5 disabled:cursor-not-allowed disabled:opacity-50"
                  />

                  {emailDraft && (
                    <p className="mt-3 text-xs text-green-400">
                      Generated using {sourceCount} relevant document chunks.
                    </p>
                  )}
                </div>

                {/* Attachments */}
                <div className="border-t border-[#303030] pt-4">
                  <p className="text-xs font-bold tracking-wider text-neutral-600">
                    ATTACHMENTS
                  </p>

                  {selectedDocumentIds.length > 0 ? (
                    <div className="mt-3 space-y-2">
                      {documents
                        .filter((document) =>
                          selectedDocumentIds.includes(document.id),
                        )
                        .map((document) => (
                          <div
                            key={document.id}
                            className="flex items-center gap-3 rounded-xl border border-[#303030] bg-[#171717] p-3"
                          >
                            <FileText
                              size={18}
                              className="shrink-0 text-neutral-400"
                            />

                            <span className="truncate text-sm text-neutral-300">
                              {document.fileName}
                            </span>
                          </div>
                        ))}
                    </div>
                  ) : (
                    <p className="mt-2 text-sm text-neutral-400">
                      No documents selected.
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={handleRejectEmail}
                  disabled={
                    !emailDraft ||
                    emailStatus === "APPROVED" ||
                    emailStatus === "READY_TO_SEND" ||
                    emailStatus === "REJECTED" ||
                    emailStatus === "SENT"
                  }
                  className="flex items-center justify-center gap-2 rounded-xl border border-red-500/20 bg-red-500/5 py-3.5 text-sm font-bold text-red-400 transition hover:bg-red-500/10 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Reject Email
                </button>

                <button
                  type="button"
                  onClick={handleApproveEmail}
                  disabled={
                    !emailDraft ||
                    isSending ||
                    emailStatus === "SENT" ||
                    emailStatus === "APPROVED" ||
                    emailStatus === "REJECTED"
                  }
                  className="flex items-center justify-center gap-2 rounded-xl border border-green-500/20 bg-green-500/5 py-3.5 text-sm font-bold text-green-400 transition hover:bg-green-500/10 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  {isSending ? (
                    <Loader2 size={16} className="animate-spin" />
                  ) : (
                    <CheckCircle2 size={16} />
                  )}

                  {isSending
                    ? "Sending..."
                    : emailStatus === "SENT"
                      ? "Sent"
                      : emailStatus === "APPROVED"
                        ? "Approved"
                        : emailStatus === "REJECTED"
                          ? "Rejected"
                          : "Approve & Send"}
                </button>
              </div>

              {emailStatus === "APPROVED" && (
                <p className="mt-3 text-center text-xs text-green-400">
                  Email approved! Ready for the Gmail sending workflow.
                </p>
              )}

              {emailStatus === "REJECTED" && (
                <p className="mt-3 text-center text-xs text-red-400">
                  Email rejected. Generate a new email to continue.
                </p>
              )}

              <p className="mt-4 text-center text-xs text-neutral-600">
                AI-generated response. Please verify important information.
              </p>
            </motion.section>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-10 flex items-center justify-center gap-2 text-xs text-neutral-600">
          <Sparkles size={13} />
          Powered by MailPilot AI
        </div>
      </div>
    </main>
  );
}
