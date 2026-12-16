"use client";
import { useSession } from "next-auth/react";
import {
  ArrowRight,
  DiagramFlowVertical,
  FileSearchCorner,
  Sparkles,
} from "lucide-react";
import Link from "next/link";

export default function Hero() {
  const { status } = useSession();
  const startLink = status === "authenticated" ? "/agent" : "/login";
  return (
    <section className="relative flex flex-col items-center py-20 gap-20">
      <div className="grid w-full items-center gap-16 lg:grid-cols-2">
        {/* Left Content */}
        <div className="flex flex-col items-start">
          <div className="mb-7 flex items-center gap-2 rounded-full border border-[#303030] bg-[#1c1c1c] px-4 py-2 shadow-[inset_2px_2px_5px_#101010,inset_-2px_-2px_5px_#252525]">
            <span className="h-2 w-2 rounded-full bg-green-400 shadow-[0_0_8px_#4ade80]" />
            <span className="text-xs font-medium tracking-wide text-neutral-400">
              AI-POWERED EMAIL AUTOMATION
            </span>
          </div>

          <h1 className="text-5xl font-black leading-[1.1] tracking-tight text-white sm:text-6xl xl:text-7xl">
            Your Inbox.
            <br />
            Your Rules.
            <br />
            <span className="shimmer-text">Powered by AI.</span>
          </h1>

          <p className="mt-7 max-w-lg text-base leading-8 text-neutral-400 sm:text-lg">
            Connect your email, create intelligent AI agents, and automate your
            email workflow effortlessly. Less manual work. More meaningful
            productivity.
          </p>

          {/* CTA Buttons */}
          <div className="mt-10 flex flex-wrap items-center gap-5">
            <Link
              href={startLink}
              className="group flex justify-center items-center text-center gap-2 rounded-xl border border-[#333] bg-[#e5e5e5] px-7 py-3.5 text-sm font-bold text-[#171717] shadow-[4px_4px_10px_#0d0d0d,-3px_-3px_8px_#252525] transition-all duration-300 hover:bg-white active:scale-95"
            >
              {status === "loading" ? "Loading..." : "Start Automating"}

              <ArrowRight
                size={16}
                strokeWidth={3.5}
                className="mt-1 transition-transform duration-200 group-hover:translate-x-1"
              />
            </Link>

            <Link
              href="#how-it-works"
              className="rounded-xl border border-[#303030] bg-[#171717] px-7 py-3.5 text-sm font-semibold text-neutral-300 shadow-[inset_3px_3px_6px_#0d0d0d,inset_-3px_-3px_6px_#222] transition-all duration-300 hover:text-white"
            >
              Explore Features
            </Link>
          </div>

          <div className="mt-10 flex items-center gap-3 text-xs text-neutral-500">
            <span className="text-green-400">✓</span>
            Smart automation
            <span className="text-neutral-700">•</span>
            <span className="text-green-400">✓</span>
            AI-powered workflow
          </div>
        </div>

        {/* Right Dashboard Visual */}
        <div className="relative">
          <div className="absolute inset-0 rounded-full bg-white/3 blur-[100px] dashboard-glow" />

          <div className="relative rounded-3xl border border-[#303030] bg-[#1b1b1b] p-5 shadow-[15px_15px_35px_#0d0d0d,-8px_-8px_25px_#202020] dashboard-float sm:p-7">
            {/* Dashboard Header */}
            <div className="flex items-center justify-between border-b border-[#303030] pb-5">
              <div>
                <p className="text-sm font-semibold text-white">
                  Automation Dashboard
                </p>
                <p className="mt-1 text-xs text-neutral-500">
                  Your AI workspace
                </p>
              </div>

              <span className="inline-flex items-center gap-1.5 rounded-full border border-green-500/20 bg-green-500/10 px-3.5 py-1.5 text-sm font-medium text-green-400">
                <span className="h-2 w-2 rounded-full bg-green-400 animate-pulse" />{" "}
                Active
              </span>
            </div>

            {/* AI Agent Card */}
            <div className="mt-6 rounded-2xl border border-[#303030] bg-[#171717] p-5 shadow-[inset_3px_3px_8px_#101010,inset_-3px_-3px_8px_#222]">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-neutral-400">
                  YOUR AI AGENT
                </span>
                <span className="text-xs text-green-400 animate-pulse">Running...</span>
              </div>

              <h3 className="mt-4 text-xl font-bold text-white">
                Email Assistant
              </h3>

              <p className="mt-2 text-sm leading-6 text-neutral-500">
                Automatically analyzes incoming emails and prepares intelligent
                responses.
              </p>

              <div className="mt-5 flex items-center gap-2">
                <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-[#303030]">
                  <div className="h-full w-[75%] rounded-full bg-neutral-300 progress-fill" />
                </div>
                <span className="text-xs text-neutral-500">75%</span>
              </div>
            </div>

            {/* Activity */}
            <div className="mt-5">
              <p className="mb-4 text-xs font-semibold tracking-wider text-neutral-400">
                RECENT ACTIVITY
              </p>

              <div className="space-y-3">
                {[
                  {
                    title: "Email analyzed",
                    time: "Just now",
                    icon: FileSearchCorner,
                  },
                  {
                    title: "Response generated",
                    time: "2 min ago",
                    icon: Sparkles,
                  },
                  {
                    title: "Workflow completed",
                    time: "5 min ago",
                    icon: DiagramFlowVertical,
                  },
                ].map((item) => {
                  const Icon = item.icon;

                  return (
                    <div
                      key={item.title}
                      className="activity-item flex items-center justify-between rounded-xl border border-[#292929] bg-[#1d1d1d] px-4 py-3 shadow-lg duration-200 ease-in-out hover:scale-[1.02] hover:shadow-black/50"
                    >
                      <div className="flex items-center gap-3">
                        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#262626] text-neutral-300">
                          <Icon size={16} />
                        </span>
                        <p className="text-sm text-neutral-300">{item.title}</p>
                      </div>
                      <span className="text-xs text-neutral-600">
                        {item.time}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Bottom */}
            <div className="mt-5 flex items-center justify-between rounded-xl border border-[#303030] px-4 py-3">
              <p className="text-xs text-neutral-500">AI Workflow Engine</p>
              <span className="text-xs font-medium text-white">
                MailPilot AI ✦
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
