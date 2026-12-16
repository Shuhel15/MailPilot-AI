
"use client";

import { useState } from "react";
import { signOut } from "next-auth/react";
import {
  Mail,
  Bot,
  FileText,
  Upload,
  Trash2,
  AlertCircle,
  LogOut,
  Sparkles,
  Paperclip,
  Send,
} from "lucide-react";

type AgentWorkspaceProps = {
  user: {
    name: string;
    email: string;
    image: string | null;
  };
  connectedGmail: string | null;
};

export default function AgentWorkspace({
  user,
  connectedGmail,
}: AgentWorkspaceProps) {
  const [files, setFiles] = useState<File[]>([]);
  const [recipient, setRecipient] = useState("");
  const [purpose, setPurpose] = useState("");

  function handleFiles(selectedFiles: FileList | null) {
    if (!selectedFiles) return;

    const newFiles = Array.from(selectedFiles);

    setFiles((previous) => [
      ...previous,
      ...newFiles.filter(
        (newFile) =>
          !previous.some(
            (existingFile) =>
              existingFile.name === newFile.name &&
              existingFile.size === newFile.size
          )
      ),
    ]);
  }

  function removeFile(index: number) {
    setFiles((previous) =>
      previous.filter((_, i) => i !== index)
    );
  }

  const inputClass =
    "w-full rounded-xl border border-[#333333] bg-[#171717] px-4 py-3 text-sm text-white placeholder:text-neutral-600 outline-none shadow-[inset_3px_3px_6px_#101010,inset_-3px_-3px_6px_#222222] transition-all duration-300 focus:border-[#555555]";

  const cardClass =
    "rounded-2xl border border-[#292929] bg-[#1b1b1b] p-5 shadow-[6px_6px_15px_#0e0e0e,-4px_-4px_12px_#202020] sm:p-6";

  return (
    <main className="min-h-screen bg-[#171717] px-4 py-8 text-white sm:px-6 lg:px-8">

      <div className="mx-auto max-w-7xl">

        {/* Header */}
        <header className="mb-9 flex flex-wrap items-center justify-between gap-5">

          <div>
            <h1 className="text-2xl font-black tracking-tight sm:text-3xl">
              Mail<span className="text-neutral-500">Pilot.</span>
            </h1>

            <p className="mt-2 text-sm text-neutral-500">
              Your personal AI email workspace
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">

            {user.image ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={user.image}
                alt="Profile"
                className="h-10 w-10 rounded-full border border-[#414141] object-cover"
              />
            ) : (
              <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#333333] bg-[#202020] text-sm font-bold text-white shadow-[inset_2px_2px_5px_#101010,inset_-2px_-2px_5px_#292929]">
                {user.name.charAt(0).toUpperCase()}
              </div>
            )}

            <div className="hidden sm:block">
              <p className="text-sm font-semibold text-neutral-200">
                {user.name}
              </p>
              <p className="text-xs text-neutral-500">
                {user.email}
              </p>
            </div>

            <button
              onClick={() =>
                (window.location.href = "/api/google/connect")
              }
              className="flex items-center gap-2 rounded-xl border border-[#333333] bg-[#1b1b1b] px-4 py-2.5 text-xs font-semibold text-neutral-300 shadow-[4px_4px_8px_#0d0d0d,-3px_-3px_8px_#252525] transition-all hover:text-white active:scale-95 sm:text-sm"
            >
              <Mail size={15} />
              <span className="hidden sm:inline">
                {connectedGmail ? "Reconnect Gmail" : "Connect Gmail"}
              </span>
              <span className="sm:hidden">Gmail</span>
            </button>

            <button
              onClick={() => signOut({ redirectTo: "/login" })}
              className="flex items-center gap-2 rounded-xl border border-red-500/20 bg-red-500/6 px-4 py-2.5 text-xs font-semibold text-red-400 transition-all hover:bg-red-500/10 active:scale-95 sm:text-sm"
            >
              <LogOut size={15} />
              Logout
            </button>

          </div>
        </header>

        {/* Welcome */}
        <div className="mb-7">
          <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#303030] bg-[#1c1c1c] px-3 py-1.5 text-[11px] font-semibold tracking-wider text-neutral-400 shadow-[inset_2px_2px_5px_#101010,inset_-2px_-2px_5px_#252525]">
            <Sparkles size={13} />
            AI WORKSPACE
          </span>

          <h2 className="text-2xl font-black tracking-tight sm:text-3xl">
            Welcome back, {user.name.split(" ")[0]}.
          </h2>

          <p className="mt-2 text-sm leading-6 text-neutral-500">
            Everything you need to create and manage intelligent emails.
          </p>
        </div>

        {/* Gmail Status */}
        <section className={`${cardClass} mb-7`}>
          <div className="flex flex-wrap items-center justify-between gap-4">

            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#333333] bg-[#171717] text-neutral-300 shadow-[inset_3px_3px_6px_#101010,inset_-3px_-3px_6px_#222222]">
                <Mail size={22} />
              </div>

              <div>
                <h3 className="font-bold text-white">
                  Gmail Connection
                </h3>

                <p className="mt-1 text-xs text-neutral-500 sm:text-sm">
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
                  : "border-yellow-500/20 bg-yellow-500/8 text-yellow-400"
              }`}
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  connectedGmail ? "bg-green-400" : "bg-yellow-400"
                }`}
              />
              {connectedGmail ? "Connected" : "Not Connected"}
            </span>

          </div>
        </section>

        {/* Main Workspace */}
        <div className="grid gap-6 lg:grid-cols-2">

          {/* Documents */}
          <section className={cardClass}>

            <div className="mb-6 flex items-start justify-between gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <FileText size={19} className="text-neutral-300" />
                  <h2 className="text-lg font-bold text-white">
                    Your Documents
                  </h2>
                </div>

                <p className="mt-2 text-sm leading-6 text-neutral-500">
                  Upload your documents once. MailPilot will use your
                  saved documents when generating future emails.
                </p>
              </div>

              <span className="rounded-lg text-nowrap border border-[#333333] bg-[#171717] px-3 py-1.5 text-xs text-neutral-400">
                {files.length} Files
              </span>
            </div>

            {/* Upload Area */}
            <label className="group flex cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-[#444444] bg-[#171717] px-5 py-10 text-center shadow-[inset_3px_3px_8px_#101010,inset_-3px_-3px_8px_#222222] transition-all duration-300 hover:border-[#777777] hover:bg-[#1a1a1a]">

              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-[#383838] bg-[#202020] text-neutral-300 shadow-[4px_4px_8px_#0d0d0d,-3px_-3px_8px_#252525] transition-transform group-hover:-translate-y-1">
                <Upload size={23} />
              </div>

              <span className="text-sm font-bold text-neutral-200">
                Upload your documents
              </span>

              <span className="mt-2 text-xs text-neutral-500">
                PDF, DOC or DOCX · Multiple files supported
              </span>

              <span className="mt-4 rounded-lg border border-[#383838] bg-[#222222] px-4 py-2 text-xs font-semibold text-neutral-300 shadow-[2px_2px_5px_#0d0d0d,-2px_-2px_5px_#292929]">
                Browse Files
              </span>

              <input
                type="file"
                multiple
                accept=".pdf,.doc,.docx"
                className="hidden"
                onChange={(e) => {
                  handleFiles(e.target.files);
                  e.target.value = "";
                }}
              />

            </label>

            {/* Document List */}
            <div className="mt-7">

              <div className="mb-3 flex items-center justify-between">
                <h3 className="text-sm font-semibold text-neutral-300">
                  Selected Documents
                </h3>

                <span className="text-xs text-neutral-600">
                  {files.length} selected
                </span>
              </div>

              {files.length > 0 ? (
                <div className="space-y-3">

                  {files.map((file, index) => (
                    <div
                      key={`${file.name}-${file.lastModified}`}
                      className="flex items-center justify-between gap-3 rounded-xl border border-[#303030] bg-[#171717] p-3 shadow-[inset_2px_2px_5px_#101010,inset_-2px_-2px_5px_#222222]"
                    >
                      <div className="flex min-w-0 items-center gap-3">

                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#333333] bg-[#202020] text-neutral-300">
                          <FileText size={18} />
                        </div>

                        <div className="min-w-0">
                          <p className="truncate text-sm font-semibold text-neutral-200">
                            {file.name}
                          </p>

                          <p className="mt-1 text-xs text-neutral-500">
                            {(file.size / 1024).toFixed(1)} KB
                          </p>
                        </div>

                      </div>

                      <button
                        type="button"
                        onClick={() => removeFile(index)}
                        aria-label={`Remove ${file.name}`}
                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-red-500/10 bg-red-500/5 text-red-400 transition hover:bg-red-500/10"
                      >
                        <Trash2 size={15} />
                      </button>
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
                    Your selected documents will appear here.
                  </p>
                </div>
              )}

            </div>

            <p className="mt-5 flex items-start gap-2 text-xs leading-5 text-neutral-600">
              <AlertCircle size={14} className="mt-0.5 shrink-0" />
              Your documents will be available for future emails after
              they are saved to your Document Vault.
            </p>

          </section>

          {/* Right Side */}
          <div className="space-y-6">

            {/* Email Details */}
            <section className={cardClass}>

              <div className="flex items-center gap-2">
                <Bot size={20} className="text-neutral-300" />

                <h2 className="text-lg font-bold text-white">
                  Email Details
                </h2>
              </div>

              <p className="mt-2 text-sm leading-6 text-neutral-500">
                Enter the recipient and explain what email you want
                MailPilot to create.
              </p>

              <div className="mt-6 space-y-5">

                <div>
                  <label className="mb-2 block text-sm font-semibold text-neutral-300">
                    Recipient Email
                  </label>

                  <input
                    type="email"
                    value={recipient}
                    onChange={(e) => setRecipient(e.target.value)}
                    placeholder="recipient@example.com"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-neutral-300">
                    Email Purpose / Description
                  </label>

                  <textarea
                    value={purpose}
                    onChange={(e) => setPurpose(e.target.value)}
                    rows={5}
                    placeholder="Explain why you want to send this email. For example: I want to apply for a Full Stack Developer position..."
                    className={`${inputClass} resize-none`}
                  />
                </div>

              </div>

              <button
                disabled
                className="mt-6 flex w-full cursor-not-allowed items-center justify-center gap-2 rounded-xl border border-[#383838] bg-[#252525] py-3.5 text-sm font-bold text-neutral-500 shadow-[inset_3px_3px_6px_#101010,inset_-3px_-3px_6px_#303030]"
              >
                <Sparkles size={16} />
                Generate Email
              </button>

              <p className="mt-3 text-center text-xs text-neutral-600">
                AI generation will be connected next.
              </p>

            </section>

            {/* Email Preview */}
            <section className={cardClass}>

              <div className="mb-6 flex flex-wrap items-center justify-between gap-3">

                <div>
                  <div className="flex items-center gap-2">
                    <Paperclip size={18} className="text-neutral-300" />

                    <h2 className="text-lg font-bold text-white">
                      Email Preview
                    </h2>
                  </div>

                  <p className="mt-2 text-sm text-neutral-500">
                    Review your email before sending.
                  </p>
                </div>

                <span className="inline-flex items-center gap-2 rounded-full border border-yellow-500/20 bg-yellow-500/[0.07] px-3 py-1.5 text-xs font-semibold text-yellow-400">
                  <span className="h-1.5 w-1.5 rounded-full bg-yellow-400 animate-pulse" />
                  Awaiting AI
                </span>

              </div>

              <div className="space-y-5 rounded-xl border border-[#303030] bg-[#171717] p-4 shadow-[inset_3px_3px_7px_#101010,inset_-3px_-3px_7px_#222222]">

                <div>
                  <p className="text-[11px] font-bold tracking-wider text-neutral-600">
                    TO
                  </p>

                  <p className="mt-2 break-all text-sm text-neutral-300">
                    {recipient || "Recipient email will appear here"}
                  </p>
                </div>

                <div className="border-t border-[#303030] pt-4">
                  <p className="text-[11px] font-bold tracking-wider text-neutral-600">
                    SUBJECT
                  </p>

                  <p className="mt-2 text-sm text-neutral-500">
                    Generated email subject will appear here.
                  </p>
                </div>

                <div className="border-t border-[#303030] pt-4">
                  <p className="text-[11px] font-bold tracking-wider text-neutral-600">
                    MESSAGE
                  </p>

                  <p className="mt-2 whitespace-pre-wrap text-sm leading-7 text-neutral-500">
                    Your personalized email will appear here after
                    MailPilot analyzes your email purpose and saved
                    documents.
                  </p>
                </div>

                <div className="border-t border-[#303030] pt-4">
                  <p className="text-[11px] font-bold tracking-wider text-neutral-600">
                    ATTACHMENTS
                  </p>

                  <p className="mt-2 text-sm text-neutral-500">
                    Selected documents will appear here.
                  </p>
                </div>

              </div>

              <button
                disabled
                className="mt-5 flex w-full cursor-not-allowed items-center justify-center gap-2 rounded-xl border border-[#383838] bg-[#252525] py-3.5 text-sm font-bold text-neutral-500 shadow-[inset_3px_3px_6px_#101010,inset_-3px_-3px_6px_#303030]"
              >
                <Send size={16} />
                Approve & Send Email
              </button>

              <p className="mt-3 text-center text-xs text-neutral-600">
                Sending will be enabled after AI and Gmail integration.
              </p>

            </section>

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
