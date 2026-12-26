
"use client";

import { useRouter } from "next/navigation";
import { motion } from "motion/react";

export default function ConnectGmailButton() {
  const router = useRouter();

  const handleConnect = () => {
    router.push("/api/google/connect");
  };

  return (
    <motion.button initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.35 }}
      onClick={handleConnect}
      className="rounded-lg bg-blue-600 px-5 py-3 font-medium text-white hover:bg-blue-700"
    >
      Connect Gmail
    </motion.button>
  );
}
