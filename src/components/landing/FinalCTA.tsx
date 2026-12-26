"use client";
import Link from "next/link";
import { ArrowRight, Sparkles, MoveUpRight } from "lucide-react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { useState } from "react";
import { motion } from "motion/react";

export default function FinalCTA() {
    const { data: session, status } = useSession();
    const router = useRouter();
    const [loading, setLoading] = useState(false);
  
    const handleGetStarted = () => {
      if (status === "loading") return;
  
      setLoading(true);
  
      if (session) {
        router.push("/agent");
      } else {
        router.push("/login");
      }
    };
  return (
    <section className="py-16 sm:py-24 lg:py-28">

      <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.65, ease: "easeOut" }} className="relative overflow-hidden rounded-3xl border border-[#303030] bg-[#1b1b1b] px-5 py-14 text-center shadow-[8px_8px_25px_#0d0d0d,-5px_-5px_20px_#202020] sm:px-12 sm:py-20 lg:py-24">

        {/* Decorative Background */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.055),transparent_65%)]" />
        <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-0 h-px w-2/3 -translate-x-1/2 bg-linear-to-r from-transparent via-white/20 to-transparent" />

        <div className="relative z-10 mx-auto max-w-3xl">

          <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#383838] bg-[#171717] px-3.5 py-2 text-[10px] font-semibold tracking-[0.12em] text-neutral-400 shadow-[inset_2px_2px_5px_#101010,inset_-2px_-2px_5px_#252525] sm:mb-7 sm:px-4 sm:text-xs">
            <Sparkles size={14} />
            YOUR NEXT STEP STARTS HERE
          </span>

          <h2 className="text-4xl font-black leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl">
            Ready to Take Control
            <span className="shimmer-text mt-2 block">
              of Your Inbox?
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-[15px] leading-7 text-neutral-400 sm:mt-7 sm:text-lg sm:leading-8">
            Stop spending hours on repetitive email tasks.
            Start building smarter workflows with AI-powered
            email automation.
          </p>

          <div className="mt-8 flex flex-col items-stretch justify-center gap-3 min-[480px]:items-center sm:mt-10 sm:flex-row sm:gap-4">

<button
  onClick={handleGetStarted}
  disabled={status === "loading" || loading}
  className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-[#333333] bg-[#e5e5e5] px-6 py-3.5 text-sm font-bold text-[#171717] shadow-[4px_4px_10px_#0d0d0d,-3px_-3px_8px_#252525] transition-all duration-300 hover:bg-white active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60 sm:px-7"
>
  {status === "loading"
    ? "Checking..."
    : loading
      ? "Redirecting..."
      : "Get Started Now"}

  <ArrowRight
    size={16}
    strokeWidth={3.5}
    className="transition-transform duration-200 group-hover:translate-x-1"
  />
</button>

            <Link
              href="#how-it-works"
              className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl border border-[#353535] bg-[#171717] px-6 py-3.5 text-sm font-semibold text-neutral-300 shadow-[inset_3px_3px_6px_#0d0d0d,inset_-3px_-3px_6px_#222] transition-all duration-300 hover:text-white active:scale-[0.98] min-[480px]:w-auto sm:px-7"
            >
              See How It Works
              <MoveUpRight size={16} />
            </Link>

          </div>

          <p className="mt-7 text-xs text-neutral-600">
            Make your email workflow smarter with MailPilot.
          </p>

        </div>
      </motion.div>

    </section>
  );
}
