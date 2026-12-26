"use client";
import { useSession } from "next-auth/react";
import {
  ArrowRight,
  DiagramFlowVertical,
  FileSearchCorner,
  Sparkles,
} from "lucide-react";
import Link from "next/link";
import { motion } from "motion/react";

export default function Hero() {
  const { status } = useSession();
  const startLink = status === "authenticated" ? "/agent" : "/login";
  return (
    <section className="relative flex flex-col items-center gap-16 py-14 sm:gap-20 sm:py-20 lg:py-24">
      <motion.div initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.65, ease: "easeOut" }} className="grid w-full items-center gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16 xl:gap-20">
        {/* Left Content */}
        <div className="flex min-w-0 flex-col items-start">
          <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-[#303030] bg-[#1c1c1c] px-3.5 py-2 shadow-[inset_2px_2px_5px_#101010,inset_-2px_-2px_5px_#252525] sm:mb-7 sm:px-4">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-40" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-green-400" />
            </span>
            <span className="text-[10px] font-semibold tracking-[0.12em] text-neutral-400 sm:text-xs">
              AI-POWERED EMAIL AUTOMATION
            </span>
          </div>

          <h1 className="max-w-2xl text-[clamp(2.8rem,7vw,5.8rem)] font-black leading-[0.99] tracking-[-0.055em] text-white">
            Your Inbox.
            <br />
            Your Rules.
            <br />
            <span className="shimmer-text inline-block pb-1">Powered by AI.</span>
          </h1>

          <p className="mt-6 max-w-xl text-[15px] leading-7 text-neutral-400 sm:mt-7 sm:text-lg sm:leading-8">
            Connect your email, create intelligent AI agents, and automate your
            email workflow effortlessly. Less manual work. More meaningful
            productivity.
          </p>

          {/* CTA Buttons */}
          <div className="mt-8 flex w-full flex-col gap-3 min-[440px]:w-auto min-[440px]:flex-row min-[440px]:items-center sm:mt-10 sm:gap-4">
            <Link
              href={startLink}
              className="group flex min-h-12 items-center justify-center gap-2 rounded-xl border border-[#333] bg-[#e5e5e5] px-6 py-3.5 text-center text-sm font-bold text-[#171717] shadow-[4px_4px_10px_#0d0d0d,-3px_-3px_8px_#252525] transition-all duration-300 hover:bg-white active:scale-[0.98] sm:px-7"
            >
              {status === "loading" ? "Loading..." : "Start Automating"}

              <ArrowRight
                size={16}
                strokeWidth={3.5}
                className="transition-transform duration-200 group-hover:translate-x-1"
              />
            </Link>

            <Link
              href="#how-it-works"
              className="flex min-h-12 items-center justify-center rounded-xl border border-[#303030] bg-[#171717] px-6 py-3.5 text-sm font-semibold text-neutral-300 shadow-[inset_3px_3px_6px_#0d0d0d,inset_-3px_-3px_6px_#222] transition-all duration-300 hover:text-white sm:px-7"
            >
              Explore Features
            </Link>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-neutral-500 sm:mt-9">
            <span className="text-green-400">✓</span>
            Smart automation
            <span className="text-neutral-700">•</span>
            <span className="text-green-400">✓</span>
            AI-powered workflow
          </div>
        </div>

        {/* Right Dashboard Visual */}
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.7, delay: 0.12, ease: "easeOut" }} className="relative mx-auto w-full max-w-xl lg:max-w-none">
          <div aria-hidden="true" className="absolute -inset-5 rounded-full bg-white/[0.035] blur-[90px] dashboard-glow sm:-inset-8" />

          <div className="relative overflow-hidden rounded-3xl border border-[#303030] bg-[#1b1b1b] p-4 shadow-[15px_15px_35px_#0d0d0d,-8px_-8px_25px_#202020] sm:p-6 lg:p-7">
            <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-white/20 to-transparent" />
            {/* Dashboard Header */}
            <div className="flex items-center justify-between gap-3 border-b border-[#303030] pb-4 sm:pb-5">
              <div className="flex min-w-0 items-center gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#353535] bg-[#222] text-neutral-200">
                  <Sparkles size={16} />
                </span>
                <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-white">
                  Automation Dashboard
                </p>
                <p className="mt-1 text-xs text-neutral-500">
                  Your AI workspace
                </p>
                </div>
              </div>

              <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-green-500/20 bg-green-500/10 px-2.5 py-1.5 text-[11px] font-semibold text-green-400 sm:px-3.5 sm:text-xs">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-green-400" />
                Live
              </span>
            </div>

            {/* AI Agent Card */}
            <div className="mt-4 rounded-2xl border border-[#303030] bg-[#171717] p-4 shadow-[inset_3px_3px_8px_#101010,inset_-3px_-3px_8px_#222] sm:mt-6 sm:p-5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-neutral-400">
                  YOUR AI AGENT
                </span>
                <span className="text-[11px] text-green-400 sm:text-xs">Running</span>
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
                      className="activity-item flex items-center justify-between gap-3 rounded-xl border border-[#292929] bg-[#1d1d1d] px-3 py-3 shadow-lg duration-200 ease-in-out hover:shadow-black/50 sm:px-4"
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#262626] text-neutral-300">
                          <Icon size={16} />
                        </span>
                        <p className="truncate text-xs text-neutral-300 sm:text-sm">{item.title}</p>
                      </div>
                      <span className="shrink-0 text-[10px] text-neutral-600 sm:text-xs">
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
        </motion.div>
      </motion.div>
    </section>
  );
}
