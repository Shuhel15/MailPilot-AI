
"use client";

import { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";
import { motion } from "motion/react";

const faqs = [
  {
    question: "What is MailPilot?",
    answer:
      "MailPilot is an AI-powered email automation platform that helps you manage repetitive email tasks using intelligent AI agents and customizable workflows.",
  },
  {
    question: "How does AI email automation work?",
    answer:
      "You configure an AI agent with instructions and connect it to your email workflow. The agent can then process email-related tasks and generate responses based on your configuration.",
  },
  {
    question: "Do I need coding knowledge to use MailPilot?",
    answer:
      "MailPilot is designed to make email automation easier through configurable AI agents and workflows. You don't need to build an AI model yourself.",
  },
  {
    question: "Can I customize my AI agents?",
    answer:
      "Yes. You can define agent instructions and customize how your AI agent handles different email-related tasks.",
  },
  {
    question: "Will AI send emails without my permission?",
    answer:
      "Your workflow can include a human approval step. You can configure important actions to require your review before execution.",
  },
  {
    question: "Is MailPilot free to use?",
    answer:
      "Pricing and plan availability will depend on the plans offered by MailPilot. Check the latest pricing information before getting started.",
  },
];

export default function FAQ() {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="scroll-mt-24 py-16 sm:py-24 lg:py-28">

      {/* Heading */}
      <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.55 }} className="mx-auto mb-10 max-w-2xl text-center sm:mb-14">
        <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#303030] bg-[#1c1c1c] px-4 py-2 text-xs font-semibold tracking-wider text-neutral-400 shadow-[inset_2px_2px_5px_#101010,inset_-2px_-2px_5px_#252525]">
          <HelpCircle size={14} />
          GOT QUESTIONS?
        </span>

        <h2 className="text-4xl font-black leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl">
          Frequently Asked
          <span className="shimmer-text mt-2 block">
            Questions.
          </span>
        </h2>

        <p className="mx-auto mt-6 max-w-xl text-base leading-8 text-neutral-400 sm:text-lg">
          Everything you need to know about MailPilot and
          how it helps simplify your email workflow.
        </p>
      </motion.div>

      {/* Accordion */}
      <div className="mx-auto max-w-3xl space-y-3.5">

        {faqs.map((faq, index) => {
          const isActive = activeIndex === index;

          return (
            <motion.div
              key={faq.question}
              initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.25 }} transition={{ duration: 0.45, delay: index * 0.05 }}
              className={`overflow-hidden rounded-2xl border bg-[#1b1b1b] transition-all duration-300 ${
                isActive
                  ? "border-[#454545] shadow-[inset_3px_3px_7px_#101010,inset_-3px_-3px_7px_#222]"
                  : "border-[#292929] shadow-[4px_4px_10px_#0e0e0e,-3px_-3px_8px_#202020]"
              }`}
            >
              <button
                type="button"
                onClick={() =>
                  setActiveIndex(isActive ? null : index)
                }
                aria-expanded={isActive}
                aria-controls={`faq-answer-${index}`}
                className="flex w-full items-center justify-between gap-5 px-5 py-5 text-left sm:px-7"
              >
                <span className="text-left text-sm font-bold leading-6 text-neutral-200 transition-colors hover:text-white sm:text-base">
                  {faq.question}
                </span>

                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#333] bg-[#171717] text-neutral-400">
                  <ChevronDown
                    size={17}
                    className={`transition-transform duration-300 ${
                      isActive ? "rotate-180 text-white" : ""
                    }`}
                  />
                </span>
              </button>

              <div
                id={`faq-answer-${index}`}
                className={`grid transition-all duration-300 ease-in-out ${
                  isActive
                    ? "grid-rows-[1fr] opacity-100"
                    : "grid-rows-[0fr] opacity-0"
                }`}
              >
                <div className="overflow-hidden">
                  <p className="px-5 pb-6 text-sm leading-7 text-neutral-400 sm:px-7">
                    {faq.answer}
                  </p>
                </div>
              </div>
            </motion.div>
          );
        })}

      </div>

    </section>
  );
}
