
"use client";

import Link from "next/link";
import { useState } from "react";
import { useSession } from "next-auth/react";
import {
  Menu,
  X,
  ChevronRight,
  SquareArrowUpRight,
  LogOut,
  SquareArrowUpRightExit,
} from "lucide-react";
import { signOut } from "next-auth/react";
import { motion } from "motion/react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { data: session, status } = useSession();

  const isLoggedIn = status === "authenticated";

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Features", href: "#features" },
    { name: "How it works", href: "#how-it-works" },
    { name: "FAQ", href: "#faq" },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full py-4 sm:py-6">
      <motion.div initial={{ opacity: 0, y: -12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4 }} className="relative">
        <div className="flex items-center justify-between rounded-2xl border border-[#262626] bg-[#171717] px-4 py-3 shadow-[inset_3px_3px_8px_#101010,inset_-3px_-3px_8px_#202020] sm:px-6">

          {/* Logo */}
          <Link
            href="/"
            onClick={() => setIsOpen(false)}
            className="text-xl font-black tracking-tight text-white sm:text-2xl"
          >
            <h1>
              Mail<span className="text-neutral-500">Pilot.</span>
            </h1>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-2 md:flex">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="rounded-xl px-4 py-2 text-sm font-semibold text-neutral-400 transition-colors duration-300 hover:bg-[#222222] hover:text-white"
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Desktop Right Actions */}
          <div className="hidden items-center gap-3 sm:flex">

            {status === "loading" ? null : isLoggedIn ? (
              <Link
                href="/agent"
                className="flex items-center gap-3 rounded-xl border border-[#303030] bg-[#171717] px-4 py-2 shadow-[4px_4px_8px_#0d0d0d,-3px_-3px_8px_#222222] transition hover:bg-[#222222]"
              >
                {session.user?.image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={session.user.image}
                    alt="Profile"
                    className="h-8 w-8 rounded-full object-cover"
                  />
                ) : (
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-neutral-700 text-sm font-bold text-white">
                    {session.user?.name?.charAt(0) ?? "U"}
                  </div>
                )}

                <span className="max-w-32 truncate text-sm font-semibold text-white">
                  {session.user?.name ?? "My Account"}
                </span>
                <ChevronRight size={15} className="text-neutral-400" />
              </Link>
            ) : (
              <Link
                href="/login"
                className="group flex items-center justify-center gap-2 rounded-xl border border-[#303030] bg-[#171717] px-5 py-2.5 text-sm font-semibold text-white shadow-[4px_4px_8px_#0d0d0d,-3px_-3px_8px_#222222] transition-all duration-300 hover:shadow-[inset_3px_3px_6px_#0d0d0d,inset_-3px_-3px_6px_#222222] active:scale-95"
              >
                Get Started
                <SquareArrowUpRightExit
                 size={16} strokeWidth={3}
                  className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </Link>
            )}
          </div>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#303030] bg-[#171717] text-neutral-300 shadow-[3px_3px_7px_#0d0d0d,-2px_-2px_6px_#222] transition-all duration-300 hover:text-white active:scale-95 sm:hidden"
          >
            {isOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>

        {/* Mobile Dropdown */}
        <div
          className={`absolute left-0 right-0 top-[calc(100%+10px)] overflow-hidden rounded-2xl border border-[#303030] bg-[#191919] shadow-[8px_8px_20px_#0d0d0d,-4px_-4px_15px_#202020] transition-all duration-300 ease-in-out sm:hidden ${
            isOpen
              ? "visible translate-y-0 opacity-100"
              : "invisible -translate-y-2 opacity-0 pointer-events-none"
          }`}
        >
          <div className="flex flex-col gap-1 p-3">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="flex items-center justify-between rounded-xl px-4 py-3.5 text-sm font-medium text-neutral-400 transition-all duration-200 hover:bg-[#222222] hover:text-white"
              >
                {link.name}
                <ChevronRight size={16} className="text-neutral-600" />
              </Link>
            ))}

            <div className="my-2 border-t border-[#303030]" />

            {status === "loading" ? null : isLoggedIn ? (
              <>
                <Link
                  href="/agent"
                  onClick={() => setIsOpen(false)}
                  className="flex items-center gap-3 rounded-xl bg-[#222222] px-4 py-3"
                >
                  {session.user?.image ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={session.user.image}
                      alt="Profile"
                      className="h-9 w-9 rounded-full object-cover"
                    />
                  ) : (
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-neutral-700 font-bold">
                      {session.user?.name?.charAt(0) ?? "U"}
                    </div>
                  )}

                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-white">
                      {session.user?.name ?? "My Account"}
                    </p>
                    <p className="text-xs text-neutral-500">
                      Open Agent Workspace
                    </p>
                  </div>
                </Link>

                <button
                  onClick={() => {
                    setIsOpen(false);
                    signOut({ redirectTo: "/login" });
                  }}
                  className="flex items-center justify-center gap-2 rounded-xl border border-red-500/20 bg-red-500/10 px-5 py-3.5 text-sm font-semibold text-red-400"
                >
                  <LogOut size={16} />
                  Logout
                </button>
              </>
            ) : (
              <Link
                href="/login"
                onClick={() => setIsOpen(false)}
                className="group flex items-center justify-center gap-2 rounded-xl border border-[#303030] bg-[#171717] px-5 py-3.5 text-sm font-semibold text-white shadow-[inset_3px_3px_6px_#0d0d0d,inset_-3px_-3px_6px_#222222] transition-all duration-300 hover:text-neutral-300 active:scale-95"
              >
                Get Started
                <SquareArrowUpRight size={15} />
              </Link>
            )}
          </div>
        </div>
      </motion.div>
    </nav>
  );
}
