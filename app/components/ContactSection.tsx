"use client";

import { PROFILE } from "@/lib/portfolio";
import { motion } from "framer-motion";
import { ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import { useState } from "react";
import { FaGithub, FaInstagram, FaLinkedin, FaXTwitter } from "react-icons/fa6";

export function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [copied, setCopied] = useState(false);
  const [opened, setOpened] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Portfolio inquiry from ${name.trim() || "visitor"}`
    );
    const body = encodeURIComponent(
      `${message.trim()}\n\n—\nFrom: ${name.trim()}${email.trim() ? ` (${email.trim()})` : ""}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setOpened(true);
    window.setTimeout(() => setOpened(false), 3500);
  };

  const socials = [
    { label: "GitHub", href: PROFILE.socials.github, icon: FaGithub },
    { label: "LinkedIn", href: PROFILE.socials.linkedin, icon: FaLinkedin },
    { label: "X", href: PROFILE.socials.x, icon: FaXTwitter },
    { label: "Instagram", href: PROFILE.socials.instagram, icon: FaInstagram },
  ];

  return (
    <section
      id="contact"
      className="scroll-mt-20 border-t border-white/[0.07] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="surface-card grid gap-10 rounded-3xl p-6 sm:p-10 lg:grid-cols-[0.9fr_1.1fr] lg:p-12">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.45 }}
            className="flex flex-col justify-between"
          >
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-emerald-400">
                Contact
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-zinc-50 sm:text-4xl">
                Let&apos;s build something useful.
              </h2>
              <p className="mt-4 max-w-md text-sm leading-7 text-zinc-400 sm:text-[15px]">
                Open to mobile developer roles, full-stack collaborations, and product
                builds. Copy my email directly or send a quick message using the form.
              </p>

              <button
                type="button"
                onClick={handleCopy}
                className="mt-6 inline-flex items-center gap-2.5 rounded-xl border border-white/[0.12] bg-black/40 px-4 py-3 font-mono text-xs text-zinc-200 transition-colors hover:border-emerald-400/40 hover:bg-white/[0.05]"
              >
                <Mail className="size-4 text-emerald-400" />
                <span>{PROFILE.email}</span>
                {copied ? (
                  <Check className="ml-1 size-3.5 text-emerald-400" />
                ) : (
                  <Copy className="ml-1 size-3.5 text-zinc-500" />
                )}
              </button>
            </div>

            <div className="mt-10 flex flex-wrap gap-2.5">
              {socials.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/[0.1] bg-white/[0.03] px-3.5 py-2 text-xs text-zinc-300 transition-colors hover:border-white/[0.22] hover:bg-white/[0.07] hover:text-zinc-50"
                >
                  <Icon className="size-3.5" />
                  {label}
                </a>
              ))}
            </div>
          </motion.div>

          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="space-y-4 rounded-2xl border border-white/[0.08] bg-black/35 p-5 sm:p-6"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <label htmlFor="contact-name" className="text-xs font-medium text-zinc-300">
                  Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="h-11 w-full rounded-xl border border-white/[0.1] bg-white/[0.03] px-3.5 text-sm text-zinc-100 placeholder:text-zinc-500 focus:border-emerald-400/50 focus:outline-none"
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="contact-email" className="text-xs font-medium text-zinc-300">
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="h-11 w-full rounded-xl border border-white/[0.1] bg-white/[0.03] px-3.5 text-sm text-zinc-100 placeholder:text-zinc-500 focus:border-emerald-400/50 focus:outline-none"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label htmlFor="contact-message" className="text-xs font-medium text-zinc-300">
                Message
              </label>
              <textarea
                id="contact-message"
                required
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me about the role, project, or timeline..."
                className="w-full resize-none rounded-xl border border-white/[0.1] bg-white/[0.03] px-3.5 py-3 text-sm text-zinc-100 placeholder:text-zinc-500 focus:border-emerald-400/50 focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-zinc-100 px-5 text-sm font-semibold text-zinc-950 transition-colors hover:bg-emerald-300"
            >
              Open in email app
              <ArrowUpRight className="size-4" />
            </button>

            <p className="text-center font-mono text-[10.5px] text-zinc-500">
              {opened
                ? "Email draft opened — feel free to hit send in your mail client."
                : "Opens a pre-filled draft in your default mail client. Zero tracking."}
            </p>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
