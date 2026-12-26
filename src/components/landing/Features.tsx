"use client";
import {
  BrainCircuit,
  Workflow,
  MailCheck,
  Bot,
  ShieldCheck,
  Activity,
  ArrowUpRight,
} from "lucide-react";
import { motion } from "motion/react";

const features = [
  {
    number: "01",
    icon: BrainCircuit,
    title: "AI-Powered Intelligence",
    description:
      "Let AI understand your emails, identify important information, and generate context-aware responses.",
  },
  {
    number: "02",
    icon: Workflow,
    title: "Automated Workflows",
    description:
      "Create intelligent workflows that handle repetitive email tasks without manual intervention.",
  },
  {
    number: "03",
    icon: MailCheck,
    title: "Smart Email Replies",
    description:
      "Generate relevant, personalized email drafts with AI and spend less time writing.",
  },
  {
    number: "04",
    icon: Bot,
    title: "Custom AI Agents",
    description:
      "Build intelligent agents designed around your requirements and email automation goals.",
  },
  {
    number: "05",
    icon: ShieldCheck,
    title: "Human Approval",
    description:
      "Keep control over important decisions by reviewing AI-generated actions before execution.",
  },
  {
    number: "06",
    icon: Activity,
    title: "Activity Monitoring",
    description:
      "Monitor your AI agents, track workflow execution, and understand every action.",
  },
];

export default function Features() {
  return (
    <section id="features" className="scroll-mt-24 py-16 sm:py-24 lg:py-28">

      {/* Section Heading */}
      <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.55 }} className="mx-auto mb-12 max-w-2xl text-center sm:mb-16">

        <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#303030] bg-[#1c1c1c] px-4 py-2 text-xs font-semibold tracking-wider text-neutral-400 shadow-[inset_2px_2px_5px_#101010,inset_-2px_-2px_5px_#252525]">
          <span className="h-1.5 w-1.5 rounded-full bg-green-400" />
          WHAT MAILPILOT OFFERS
        </span>

        <h2 className="text-4xl font-black leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl">
          Everything Your Inbox
          <span className="shimmer-text block mt-2">
            Needs.
          </span>
        </h2>

        <p className="mx-auto mt-6 max-w-xl text-base leading-8 text-neutral-400 sm:text-lg">
          From intelligent email responses to automated workflows,
          everything you need to make your inbox work smarter.
        </p>

      </motion.div>

      {/* Feature Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">

        {features.map((feature) => {
          const Icon = feature.icon;

          return (
            <motion.div
              key={feature.number}
              initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.5, delay: Number(feature.number) * 0.06 }}
              className="group relative overflow-hidden rounded-2xl border border-[#292929] bg-[#1b1b1b] p-5 shadow-[6px_6px_15px_#0e0e0e,-4px_-4px_12px_#202020] transition-all duration-300 hover:-translate-y-1 hover:border-[#414141] hover:shadow-[8px_8px_20px_#0d0d0d,-5px_-5px_15px_#222222] sm:p-7"
            >
              <div aria-hidden="true" className="absolute -right-12 -top-16 h-32 w-32 rounded-full bg-white/2.5 blur-2xl transition-colors group-hover:bg-white/5" />

              {/* Top Row */}
              <div className="relative mb-7 flex items-center justify-between sm:mb-9">

                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#333333] bg-[#171717] text-neutral-300 shadow-[inset_3px_3px_6px_#0d0d0d,inset_-3px_-3px_6px_#222222] transition-all duration-300 group-hover:text-white">
                  <Icon size={22} strokeWidth={1.7} />
                </div>

                <span className="font-mono text-xs text-neutral-600">
                  / {feature.number}
                </span>

              </div>

              {/* Content */}
              <h3 className="text-xl font-bold tracking-tight text-white sm:text-[1.35rem]">
                {feature.title}
              </h3>

              <p className="mt-3 min-h-20 text-sm leading-7 text-neutral-400">
                {feature.description}
              </p>

              {/* Bottom Decoration */}
              <div className="mt-7 flex items-center justify-between border-t border-[#303030] pt-5">

                <span className="text-xs font-medium tracking-wide text-neutral-600 transition-colors duration-300 group-hover:text-neutral-300">
                  MAILPILOT CAPABILITY
                </span>

                <ArrowUpRight
                  size={17}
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
