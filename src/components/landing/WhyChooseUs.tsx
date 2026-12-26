"use client";
import {
  Clock3,
  BrainCircuit,
  Workflow,
  ShieldCheck,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";
import { motion } from "motion/react";

const benefits = [
  {
    icon: Clock3,
    number: "01",
    title: "Save Valuable Time",
    description:
      "Spend less time handling repetitive emails and more time focusing on work that actually matters.",
  },
  {
    icon: BrainCircuit,
    number: "02",
    title: "Smarter Decisions",
    description:
      "Use AI-powered intelligence to understand email context and generate more relevant responses.",
  },
  {
    icon: Workflow,
    number: "03",
    title: "Automate Repetitive Tasks",
    description:
      "Build workflows that help your AI agents handle recurring email operations automatically.",
  },
  {
    icon: ShieldCheck,
    number: "04",
    title: "Stay in Control",
    description:
      "Configure agent instructions and keep human approval in your workflow whenever necessary.",
  },
];

export default function WhyChooseUs() {
  return (
    <section id="why-mailpilot" className="scroll-mt-24 py-16 sm:py-24 lg:py-28">

      {/* Heading */}
      <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.55 }} className="mx-auto mb-12 max-w-2xl text-center sm:mb-16">
        <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#303030] bg-[#1c1c1c] px-4 py-2 text-xs font-semibold tracking-wider text-neutral-400 shadow-[inset_2px_2px_5px_#101010,inset_-2px_-2px_5px_#252525]">
          <Sparkles size={14} />
          WHY MAILPILOT
        </span>

        <h2 className="text-4xl font-black leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl">
          Work Smarter.
          <span className="shimmer-text mt-2 block">
            Not Harder.
          </span>
        </h2>

        <p className="mx-auto mt-6 max-w-xl text-base leading-8 text-neutral-400 sm:text-lg">
          Your inbox should work for you, not the other way around.
          Let intelligent automation simplify your everyday email tasks.
        </p>
      </motion.div>

      {/* Benefits */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:gap-5">

        {benefits.map((item) => {
          const Icon = item.icon;

          return (
            <motion.div
              key={item.number}
              initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.5, delay: Number(item.number) * 0.08 }}
              className="group relative overflow-hidden rounded-2xl border border-[#292929] bg-[#1b1b1b] p-5 shadow-[6px_6px_15px_#0e0e0e,-4px_-4px_12px_#202020] transition-all duration-300 hover:-translate-y-1 hover:border-[#414141] sm:p-8"
            >
              <div aria-hidden="true" className="absolute -right-12 -top-16 h-32 w-32 rounded-full bg-white/2.5 blur-2xl transition-colors group-hover:bg-white/5" />
              <div className="relative flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#333] bg-[#171717] text-neutral-300 shadow-[inset_3px_3px_6px_#0d0d0d,inset_-3px_-3px_6px_#222] transition-colors group-hover:text-white">
                  <Icon size={23} strokeWidth={1.7} />
                </div>

                <span className="font-mono text-xs text-neutral-600">
                  / {item.number}
                </span>
              </div>

              <h3 className="mt-7 text-2xl font-bold text-white">
                {item.title}
              </h3>

              <p className="mt-3 max-w-lg text-sm leading-7 text-neutral-400">
                {item.description}
              </p>

              <div className="mt-7 flex items-center justify-between border-t border-[#303030] pt-5">
                <span className="text-xs font-medium tracking-wider text-neutral-600">
                  BUILT FOR PRODUCTIVITY
                </span>

                <ArrowUpRight
                  size={18}
                  className="text-neutral-600 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-white"
                />
              </div>
            </motion.div>
          );
        })}

      </div>
    </section>
  );
}
