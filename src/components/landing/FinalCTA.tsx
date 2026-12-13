
import Link from "next/link";
import { ArrowRight, Sparkles, MoveUpRight } from "lucide-react";

export default function FinalCTA() {
  return (
    <section className="py-20 sm:py-28">

      <div className="relative overflow-hidden rounded-3xl border border-[#303030] bg-[#1b1b1b] px-6 py-16 text-center shadow-[8px_8px_25px_#0d0d0d,-5px_-5px_20px_#202020] sm:px-12 sm:py-24">

        {/* Decorative Background */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.045),transparent_65%)]" />

        <div className="relative z-10 mx-auto max-w-3xl">

          <span className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#383838] bg-[#171717] px-4 py-2 text-xs font-semibold tracking-wider text-neutral-400 shadow-[inset_2px_2px_5px_#101010,inset_-2px_-2px_5px_#252525]">
            <Sparkles size={14} />
            YOUR NEXT STEP STARTS HERE
          </span>

          <h2 className="text-4xl font-black leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
            Ready to Take Control
            <span className="shimmer-text mt-2 block">
              of Your Inbox?
            </span>
          </h2>

          <p className="mx-auto mt-7 max-w-xl text-base leading-8 text-neutral-400 sm:text-lg">
            Stop spending hours on repetitive email tasks.
            Start building smarter workflows with AI-powered
            email automation.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">

            <Link
              href="/login"
              className="group inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#e5e5e5] bg-[#e5e5e5] px-8 py-4 text-sm font-bold text-[#171717] shadow-[4px_4px_10px_#0d0d0d,-3px_-3px_8px_#252525] transition-all duration-300 hover:bg-white active:scale-95 sm:w-auto"
            >
              Get Started Now
              <ArrowRight
                size={17}
                className="transition-transform duration-200 group-hover:translate-x-1"
              />
            </Link>

            <Link
              href="#how-it-works"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#353535] bg-[#171717] px-8 py-4 text-sm font-semibold text-neutral-300 shadow-[inset_3px_3px_6px_#0d0d0d,inset_-3px_-3px_6px_#222] transition-all duration-300 hover:text-white active:scale-95 sm:w-auto"
            >
              See How It Works
              <MoveUpRight size={16} />
            </Link>

          </div>

          <p className="mt-7 text-xs text-neutral-600">
            Make your email workflow smarter with MailPilot.
          </p>

        </div>
      </div>

    </section>
  );
}
