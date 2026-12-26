
"use client";

import { signIn } from "next-auth/react";
import { ArrowRight } from "lucide-react";
import { FcGoogle } from "react-icons/fc";
import { motion } from "motion/react";


export default function LoginButton() {
  return (
    <motion.button initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.35 }}
      type="button"
      onClick={() => signIn("google", { redirectTo: "/" })}
      className="group flex w-full items-center justify-center gap-3 rounded-xl bg-white px-5 py-4 text-sm font-bold text-[#171717] shadow-[0_8px_24px_rgba(0,0,0,0.2)] transition hover:bg-neutral-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#171717] active:scale-[0.99]"
    >
      <FcGoogle size={20} />
      <span>Continue with Google</span>
      <ArrowRight size={16} className="ml-auto text-neutral-500 transition-transform group-hover:translate-x-0.5" />
    </motion.button>
  );
}
