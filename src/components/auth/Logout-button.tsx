"use client";

import { signOut } from "next-auth/react";
import { motion } from "motion/react";

export default function LogoutButton() {
  return (
    <motion.button initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.35 }}
      onClick={() => signOut({ redirectTo: "/" })}
      className="rounded-lg bg-red-600 px-4 py-2 text-white hover:bg-red-700"
    >
      Logout
    </motion.button>
  );
}
