import Link from "next/link";
import { ArrowUpRight, Mail, MoveUp } from "lucide-react";
import { FaLinkedinIn, FaGithub,FaXTwitter, } from "react-icons/fa6";
import { motion } from "motion/react";

const footerLinks = {
  Product: [
    { name: "Features", href: "#features" },
    { name: "How It Works", href: "#how-it-works" },
    { name: "Why MailPilot", href: "#why-mailpilot" },
    { name: "FAQ", href: "#faq" },
  ],
  Account: [
    { name: "Get Started", href: "/login" },
    { name: "Login", href: "/login" },
  ],
};

export default function Footer() {
  return (
    <motion.footer initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.55 }} className="border-t border-[#292929] pt-14">
      <div className="grid grid-cols-1 gap-12 pb-12 sm:grid-cols-2 lg:grid-cols-4">
        {/* Brand */}
        <div className="lg:col-span-2">
          <Link
            href="/"
            className="text-2xl font-black tracking-tight text-white"
          >
            Mail<span className="text-neutral-500">Pilot.</span>
          </Link>

          <p className="mt-5 max-w-sm text-sm leading-7 text-neutral-400">
            Make your inbox work smarter. Build intelligent AI agents and
            automate your everyday email workflows with MailPilot.
          </p>

          <div className="mt-7 flex items-center gap-3">
            <Link
              href="https://github.com/Shuhel15"
              aria-label="MailPilot Home"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#303030] bg-[#1b1b1b] text-neutral-400 shadow-[3px_3px_7px_#0d0d0d,-2px_-2px_6px_#222] transition-all hover:text-white"
            >
              <FaGithub size={17} />
            </Link>

            <Link
              href="https://www.linkedin.com/in/shuhel-ahmed-ba47332a5/"
              aria-label="LinkedIn"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#303030] bg-[#1b1b1b] text-neutral-400 shadow-[3px_3px_7px_#0d0d0d,-2px_-2px_6px_#222] transition-all hover:text-white"
            >
              <FaLinkedinIn size={17} />
            </Link>
            <Link
              href="https://x.com/Shuhel5"
              aria-label="Twitter"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#303030] bg-[#1b1b1b] text-neutral-400 shadow-[3px_3px_7px_#0d0d0d,-2px_-2px_6px_#222] transition-all hover:text-white"
            >
              <FaXTwitter size={17} />
            </Link>

            <Link
              href="mailto:shuhelahmed3789@gmail.com"
              aria-label="Contact"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#303030] bg-[#1b1b1b] text-neutral-400 shadow-[3px_3px_7px_#0d0d0d,-2px_-2px_6px_#222] transition-all hover:text-white"
            >
              <Mail size={17} />
            </Link>
          </div>
        </div>

        {/* Footer Links */}
        {Object.entries(footerLinks).map(([heading, links]) => (
          <div key={heading}>
            <h3 className="mb-6 text-sm font-bold text-white">{heading}</h3>

            <ul className="space-y-4">
              {links.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="group inline-flex items-center gap-1 text-sm text-neutral-500 transition-colors hover:text-white"
                  >
                    {link.name}
                    <ArrowUpRight
                      size={13}
                      className="opacity-0 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Bottom Bar */}
      <div className="flex flex-col items-center justify-between gap-5 border-t border-[#292929] py-6 sm:flex-row">
        <p className="text-xs text-neutral-600">
          © 2026 MailPilot. All rights reserved.
        </p>

        <div className="flex items-center gap-6">
          <Link
            href="#faq"
            className="text-xs text-neutral-500 transition-colors hover:text-white"
          >
            Help & FAQ
          </Link>

          <Link
            href="/"
            className="flex items-center gap-2 text-xs text-neutral-500 transition-colors hover:text-white"
          >
            Back to top
            <MoveUp size={14} />
          </Link>
        </div>
      </div>
    </motion.footer>
  );
}
