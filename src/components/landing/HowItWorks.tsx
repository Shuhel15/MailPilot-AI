"use client";
import { Mail, Bot, Workflow, ArrowRight, Check, Sparkles } from "lucide-react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { motion } from "motion/react";

const steps = [
  {
    number: "01",
    icon: Mail,
    title: "Connect Your Email",
    description:
      "Connect your email account and give MailPilot access to your inbox. Get everything ready for intelligent automation.",
    tags: ["Email Integration", "Secure Connection"],
  },
  {
    number: "02",
    icon: Bot,
    title: "Create Your AI Agent",
    description:
      "Configure your AI agent, define its instructions, and decide how it should understand and handle your emails.",
    tags: ["Custom Instructions", "AI Intelligence"],
  },
  {
    number: "03",
    icon: Workflow,
    title: "Automate Your Workflow",
    description:
      "Build your automation workflow, execute tasks, and let your AI agent handle repetitive email operations.",
    tags: ["Smart Automation", "Workflow Execution"],
  },
];

export default function HowItWorks() {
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
    <section id="how-it-works" className="scroll-mt-24 py-16 sm:py-24 lg:py-28">
      {/* Section Heading */}
      <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.55 }} className="mx-auto mb-14 flex max-w-2xl flex-col items-center text-center sm:mb-20">
        <span className="mb-5 w-fit inline-flex items-center gap-2 rounded-full border border-[#303030] bg-[#1c1c1c] px-4 py-2 text-xs font-semibold tracking-wider text-neutral-400 shadow-[inset_2px_2px_5px_#101010,inset_-2px_-2px_5px_#252525]">
          <Sparkles size={14} />
          SIMPLE PROCESS
        </span>

        <h2 className="shimmer-text text-4xl font-black leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
          How It Works.
        </h2>

        <p className="mx-auto mt-6 max-w-xl text-base leading-8 text-neutral-400 sm:text-lg">
          Getting started with intelligent email automation is easier than you
          think. Three simple steps to transform the way you manage your inbox.
        </p>
      </motion.div>

      {/* Steps */}
      <div className="relative grid grid-cols-1 items-stretch gap-6 md:grid-cols-3 md:gap-5 lg:gap-6">
        {/* Connecting Line - Desktop */}
        <div aria-hidden="true" className="moving-line absolute left-[16%] right-[16%] top-10 hidden md:block" />
        {steps.map((step) => {
          const Icon = step.icon;

          return (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 26 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.5, delay: Number(step.number) * 0.1 }}
              className="group relative flex min-w-0 flex-col items-center text-center"
            >
              {/* Icon */}
              <div className="relative z-10 mb-7 flex h-18 w-18 items-center justify-center rounded-2xl border border-[#333333] bg-[#1b1b1b] text-neutral-300 shadow-[6px_6px_14px_#0d0d0d,-5px_-5px_14px_#222222] transition-all duration-300 group-hover:-translate-y-1 group-hover:border-[#505050] group-hover:text-white sm:mb-9 sm:h-20 sm:w-20">
                <Icon size={29} strokeWidth={1.6} />

                <span className="absolute -right-2 -top-2 flex h-7 w-7 items-center justify-center rounded-full border border-[#414141] bg-[#242424] font-mono text-[10px] font-bold text-white shadow-[2px_2px_5px_#0d0d0d]">
                  {step.number}
                </span>
              </div>

              {/* Card */}
              <div className="flex min-h-60 w-full flex-1 flex-col rounded-2xl border border-[#292929] bg-[#1b1b1b] p-5 shadow-[6px_6px_15px_#0e0e0e,-4px_-4px_12px_#202020] transition-all duration-300 group-hover:-translate-y-1 group-hover:border-[#414141] sm:p-6">
                <h3 className="text-xl font-bold tracking-tight text-white sm:text-2xl">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-neutral-400">
                  {step.description}
                </p>
                {/* Tags */}
                <div className="mt-5 flex flex-wrap justify-center gap-2">
                  {step.tags.map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#303030] bg-[#171717] px-2.5 py-2 text-[10px] font-medium text-neutral-400 shadow-[inset_2px_2px_4px_#101010,inset_-2px_-2px_4px_#222] sm:px-3 sm:text-[11px]"
                    >
                      <Check size={12} className="text-green-500" />
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Arrow - Desktop */}
              {step.number !== "03" && (
                <div className="absolute -right-4 top-6 z-20 hidden h-8 w-8 items-center justify-center rounded-full border border-[#383838] bg-[#1b1b1b] text-neutral-400 md:flex">
                  <ArrowRight size={15} />
                </div>
              )}
            </motion.div>
          );
        })}
      </div>

      {/* Bottom CTA */}
      <div className="mt-14 flex flex-col items-center gap-5 text-center sm:mt-16">
        <p className="text-sm text-neutral-500">
          Ready to make your inbox work smarter?
        </p>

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
      </div>
    </section>
  );
}
