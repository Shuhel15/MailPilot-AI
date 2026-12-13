import { Mail, Bot, Workflow, ArrowRight, Check, Sparkles } from "lucide-react";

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
  return (
    <section id="how-it-works" className="py-24 sm:py-32">
      {/* Section Heading */}
      <div className="flex flex-col items-center mx-auto mb-20 max-w-2xl text-center">
        <span className="mb-5 w-fit inline-flex items-center gap-2 rounded-full border border-[#303030] bg-[#1c1c1c] px-4 py-2 text-xs font-semibold tracking-wider text-neutral-400 shadow-[inset_2px_2px_5px_#101010,inset_-2px_-2px_5px_#252525]">
          <Sparkles size={14} />
          SIMPLE PROCESS
        </span>

        <h2 className="shimmer-text *:text-4xl font-black tracking-tight text-white sm:text-5xl lg:text-6xl">
          How It Works.
        </h2>

        <p className="mx-auto mt-6 max-w-xl text-base leading-8 text-neutral-400 sm:text-lg">
          Getting started with intelligent email automation is easier than you
          think. Three simple steps to transform the way you manage your inbox.
        </p>
      </div>

      {/* Steps */}
      <div className="relative grid grid-cols-1 items-stretch gap-8 md:grid-cols-3 md:gap-6">
        {" "}
        {/* Connecting Line - Desktop */}
        <div className="moving-line absolute left-[16%] right-[16%] top-10 hidden md:block" />{" "}
        {steps.map((step) => {
          const Icon = step.icon;

          return (
            <div
              key={step.number}
              className="group relative flex h-full flex-col items-center text-center"
            >
              {/* Icon */}
              <div className="relative z-10 mb-9 flex h-20 w-20 items-center justify-center rounded-2xl border border-[#333333] bg-[#1b1b1b] text-neutral-300 shadow-[6px_6px_14px_#0d0d0d,-5px_-5px_14px_#222222] transition-all duration-300 group-hover:-translate-y-1 group-hover:border-[#505050] group-hover:text-white">
                <Icon size={29} strokeWidth={1.6} />

                <span className="absolute -right-2 -top-2 flex h-7 w-7 items-center justify-center rounded-full border border-[#414141] bg-[#242424] font-mono text-[10px] font-bold text-white shadow-[2px_2px_5px_#0d0d0d]">
                  {step.number}
                </span>
              </div>

              {/* Card */}
              <div className="flex min-h-62.5 w-full flex-1 flex-col rounded-2xl border border-[#292929] bg-[#1b1b1b] p-6 shadow-[6px_6px_15px_#0e0e0e,-4px_-4px_12px_#202020] transition-all duration-300 group-hover:-translate-y-1 group-hover:border-[#414141]">
                {" "}
                <h3 className="text-xl font-bold tracking-tight text-white sm:text-2xl">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-neutral-400">
                  {" "}
                  {step.description}
                </p>
                {/* Tags */}
                <div className="mt-5 flex flex-wrap justify-center gap-2">
                  {" "}
                  {step.tags.map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#303030] bg-[#171717] px-3 py-2 text-[11px] font-medium text-neutral-400 shadow-[inset_2px_2px_4px_#101010,inset_-2px_-2px_4px_#222]"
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
                  {" "}
                  <ArrowRight size={15} />
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Bottom CTA */}
      <div className="mt-16 flex flex-col items-center gap-5 text-center">
        <p className="text-sm text-neutral-500">
          Ready to make your inbox work smarter?
        </p>

        <a
          href="/login"
          className="group inline-flex items-center gap-2 rounded-xl border border-[#333333] bg-[#e5e5e5] px-7 py-3.5 text-sm font-bold text-[#171717] shadow-[4px_4px_10px_#0d0d0d,-3px_-3px_8px_#252525] transition-all duration-300 hover:bg-white active:scale-95"
        >
          Get Started Now
          <ArrowRight
            size={16}
            strokeWidth={3.5}
            className="transition-transform duration-200 group-hover:translate-x-1"
          />
        </a>
      </div>
    </section>
  );
}
