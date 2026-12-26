"use client";
import LoginButton from "@/components/auth/Login-button";
import Link from "next/link";
import {
  ArrowUpRight,
  Check,
  Inbox,
  Sparkles,
  Zap,
  ShieldCheck,
  Mail,
} from "lucide-react";
import { motion } from "motion/react";


export default function LoginForm() {
  return (
    <section className="relative isolate flex min-h-[calc(100svh-5rem)] items-center justify-center overflow-hidden bg-[#171717] mt-10 ">
      {/* Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute left-1/2 top-1/2 h-128 w-lg -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/[0.018] blur-[120px]" />
        <div className="absolute left-[10%] top-[15%] h-px w-32 bg-linear-to-r from-transparent via-neutral-700/60 to-transparent" />
        <div className="absolute bottom-[15%] right-[10%] h-px w-40 bg-linear-to-r from-transparent via-neutral-700/60 to-transparent" />
      </div>

      <div className="grid w-full max-w-5xl items-center gap-14 lg:grid-cols-[1fr_0.9fr] lg:gap-20">

        {/* Login Section */}
        <motion.section initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.55 }} className="mx-auto w-full max-w-md lg:mx-0">

          {/* Brand */}
          <Link
            href="/"
            className="mb-12 inline-flex items-center gap-3 text-sm font-semibold tracking-tight text-white lg:mb-16"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#343434] bg-[#202020] text-white shadow-[inset_2px_2px_5px_#111,inset_-2px_-2px_5px_#292929]">
              <Inbox size={18} strokeWidth={1.8} />
            </span>

            <span className="text-base font-extrabold tracking-tight text-white">
              Mail<span className="text-neutral-500">Pilot</span>
            </span>
          </Link>

          {/* Heading */}
          <div className="mb-9">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#343434] bg-[#1d1d1d] px-3 py-1.5 text-[11px] font-semibold tracking-wide text-neutral-400 shadow-[inset_2px_2px_5px_#111,inset_-2px_-2px_5px_#252525]">
              <Sparkles size={13} className="text-neutral-300" />
              YOUR INBOX, ON AUTOPILOT
            </div>

            <h1 className="text-4xl font-black leading-[1.12] tracking-[-0.045em] text-white sm:text-5xl">
              <span className="shimmer-text">Make room for</span> what matters.
            </h1>

            <p className="mt-5 max-w-sm text-sm leading-7 text-neutral-400 sm:text-base">
              Sign in to build thoughtful email workflows
              that take care of the busywork for you.
            </p>
          </div>

          {/* Login Card */}
          <div className="rounded-2xl border border-[#303030] bg-[#1b1b1b] p-5 shadow-[8px_8px_20px_#101010,-4px_-4px_14px_#202020] sm:p-6">

            <div className="mb-6 flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-white">
                  Welcome back
                </p>
                <p className="mt-1 text-xs text-neutral-500">
                  Sign in securely with your Google account
                </p>
              </div>

              <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#343434] bg-[#202020] text-neutral-300">
                <ArrowUpRight size={18} />
              </span>
            </div>

            <LoginButton />

            <div className="mt-5 flex items-center justify-center gap-2 text-[11px] text-neutral-500">
              <ShieldCheck size={13} />
              Secure authentication powered by Google
            </div>

            <p className="mt-5 border-t border-[#303030] pt-4 text-center text-[11px] leading-5 text-neutral-500">
              By continuing, you agree to our{" "}
              <Link
                href="/terms"
                className="text-neutral-300 underline decoration-neutral-700 underline-offset-4 transition hover:text-white"
              >
                Terms
              </Link>{" "}
              and{" "}
              <Link
                href="/privacy"
                className="text-neutral-300 underline decoration-neutral-700 underline-offset-4 transition hover:text-white"
              >
                Privacy Policy
              </Link>.
            </p>
          </div>

          {/* Footer */}
          <p className="mt-7 text-center text-xs text-neutral-500 lg:text-left">
            New to MailPilot?{" "}
            <Link
              href="/"
              className="font-semibold text-neutral-300 transition hover:text-white"
            >
              See what you can do{" "}
              <ArrowUpRight size={12} className="inline" />
            </Link>
          </p>
        </motion.section>

        {/* Dashboard Preview */}
        <motion.aside
          initial={{ opacity: 0, x: 24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.6, delay: 0.1 }}
          className="relative mx-auto hidden w-full max-w-md lg:block"
          aria-label="MailPilot inbox automation preview"
        >
          <div className="relative rotate-1 rounded-[1.75rem] border border-[#343434] bg-[#1c1c1c] p-5 shadow-[20px_24px_60px_rgba(0,0,0,0.4),inset_1px_1px_0_rgba(255,255,255,0.035)]">

            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#303030] pb-4">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#383838] bg-[#252525] text-white">
                  <Inbox size={16} />
                </span>

                <div>
                  <p className="text-xs font-semibold text-white">
                    Inbox overview
                  </p>
                  <p className="mt-0.5 text-[10px] text-neutral-500">
                    Your morning, simplified
                  </p>
                </div>
              </div>

              <span className="flex items-center gap-1.5 rounded-full border border-emerald-900/50 bg-emerald-950/30 px-2.5 py-1 text-[9px] font-semibold text-emerald-300">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                LIVE
              </span>
            </div>

            {/* Overview */}
            <div className="py-5">
              <div className="mb-4 flex items-end justify-between">
                <div>
                  <p className="text-[11px] text-neutral-500">
                    Good morning, Alex
                  </p>
                  <p className="mt-1 text-lg font-semibold tracking-tight text-white">
                    You’re all caught up.
                  </p>
                </div>

                <span className="text-[10px] text-neutral-600">
                  9:41 AM
                </span>
              </div>

              <div className="grid grid-cols-3 gap-2">
                {[
                  { value: "12", label: "sorted" },
                  { value: "4", label: "drafted" },
                  { value: "2.5h", label: "saved" },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="rounded-xl border border-[#303030] bg-[#191919] px-3 py-3"
                  >
                    <p className="text-base font-semibold text-white">
                      {item.value}
                    </p>
                    <p className="mt-1 text-[9px] text-neutral-500">
                      {item.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Activity */}
            <div className="space-y-2 border-t border-[#303030] pt-4">
              <div className="mb-3 flex items-center justify-between">
                <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-neutral-500">
                  Recent activity
                </p>
                <span className="text-[10px] text-neutral-600">
                  View all
                </span>
              </div>

              <div className="flex items-center gap-3 rounded-xl border border-[#303030] bg-[#191919] p-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#252525] text-neutral-300">
                  <Zap size={15} />
                </span>

                <div className="min-w-0 flex-1">
                  <p className="truncate text-[11px] font-medium text-neutral-200">
                    Priority emails surfaced
                  </p>
                  <p className="mt-1 text-[9px] text-neutral-500">
                    Your triage agent · just now
                  </p>
                </div>

                <Check size={15} className="text-emerald-400" />
              </div>

              <div className="flex items-center gap-3 rounded-xl border border-[#303030] bg-[#191919] p-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#252525] text-neutral-300">
                  <Mail size={15} />
                </span>

                <div className="min-w-0 flex-1">
                  <p className="truncate text-[11px] font-medium text-neutral-200">
                    Reply drafts are ready
                  </p>
                  <p className="mt-1 text-[9px] text-neutral-500">
                    Follow-up assistant · 2 min ago
                  </p>
                </div>

                <Check size={15} className="text-emerald-400" />
              </div>
            </div>

            {/* Bottom Status */}
            <div className="mt-4 flex items-center justify-between rounded-xl border border-[#303030] bg-[#222222] px-3.5 py-3">
              <span className="text-[10px] text-neutral-400">
                Your workflow is running smoothly
              </span>

              <span className="text-[10px] font-semibold text-white">
                98%{" "}
                <span className="font-normal text-neutral-500">
                  efficiency
                </span>
              </span>
            </div>
          </div>

          <p className="relative mt-7 flex items-center justify-center gap-2 text-[11px] text-neutral-500">
            <span className="h-px w-8 bg-[#343434]" />
            <span>Less inbox. More headspace.</span>
            <span className="h-px w-8 bg-[#343434]" />
          </p>
        </motion.aside>
      </div>
    </section>
  );
}
