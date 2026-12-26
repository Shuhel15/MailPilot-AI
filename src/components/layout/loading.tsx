"use client";
import { Sparkles } from "lucide-react";
import { motion } from "motion/react";

export default function Loading() {
  return (
    <div className="flex min-h-[70vh] w-full flex-col items-center justify-center bg-[#171717] px-5">

      {/* Animated Loader */}
      <motion.div initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.4 }} className="relative flex items-center justify-center">

        {/* Outer Glow */}
        <div className="absolute h-28 w-28 animate-pulse rounded-full bg-white/5 blur-2xl" />

        {/* Rotating Border */}
        <div className="h-20 w-20 animate-spin rounded-2xl border-2 border-transparent border-t-neutral-300 border-r-neutral-500 shadow-[0_0_25px_#ffffff10]" />

        {/* Center Icon */}
        <div className="absolute flex h-14 w-14 items-center justify-center rounded-xl border border-[#303030] bg-[#1b1b1b] shadow-[inset_3px_3px_8px_#101010,inset_-3px_-3px_8px_#222]">
          <Sparkles className="h-6 w-6 animate-pulse text-white" />
        </div>
      </motion.div>

      {/* Brand */}
      <motion.div initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: 0.1 }} className="mt-8 text-center">
        <h2 className="text-xl font-bold tracking-wide text-white">
          MailPilot <span className="text-neutral-400">AI</span>
        </h2>

        <p className="mt-2 text-sm text-neutral-500">
          Preparing your workspace...
        </p>
      </motion.div>

      {/* Loading Progress */}
      <div className="mt-7 h-1 w-40 overflow-hidden rounded-full bg-[#292929]">
        <div className="h-full w-1/2 animate-[loading_1.5s_ease-in-out_infinite] rounded-full bg-neutral-200" />
      </div>

      <style jsx global>{`
        @keyframes loading {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(200%);
          }
        }
      `}</style>
    </div>
  );
}
