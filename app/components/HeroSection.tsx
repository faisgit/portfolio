"use client";

import { METRICS, PROFILE } from "@/lib/portfolio";
import { motion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, Check, Copy, MapPin } from "lucide-react";
import { useState } from "react";
import { FaGithub, FaLinkedin } from "react-icons/fa6";

const SNAPSHOT_ROWS = [
  { key: "Current Role", value: "Mobile App Developer" },
  { key: "Company", value: PROFILE.company },
  { key: "Mobile Focus", value: "Flutter · React Native · Kotlin" },
  { key: "Full-Stack", value: "Next.js · Express.js · MongoDB" },
  { key: "CI / Delivery", value: "GitHub Actions · Fastlane" },
  { key: "Location", value: PROFILE.location },
];

export function HeroSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <section
      id="home"
      className="relative mx-auto max-w-6xl px-5 pb-16 pt-28 sm:px-6 sm:pb-24 sm:pt-36 lg:px-8"
    >
      <div className="grid items-center gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-12">
        {/* Left copy */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          <div className="mb-6 flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.1] bg-white/[0.04] px-3 py-1 font-mono text-[11px] text-zinc-300">
              <MapPin className="size-3 text-emerald-400" />
              {PROFILE.location}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.08] bg-white/[0.02] px-3 py-1 font-mono text-[11px] text-zinc-400">
              {PROFILE.role}
            </span>
          </div>

          <h1 className="max-w-2xl text-[2.45rem] font-semibold leading-[1.06] tracking-[-0.035em] text-zinc-50 sm:text-5xl lg:text-[3.75rem]">
            Shipping fast mobile apps{" "}
            <span className="bg-gradient-to-r from-emerald-300 via-teal-200 to-cyan-300 bg-clip-text text-transparent">
              &amp; the systems
            </span>{" "}
            behind them.
          </h1>

          <p className="mt-6 max-w-xl text-base leading-7 text-zinc-400 sm:text-[17px]">
            {PROFILE.bio}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#work"
              className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-zinc-100 px-5 text-sm font-semibold text-zinc-950 transition-colors hover:bg-emerald-300"
            >
              Explore work
              <ArrowDownRight className="size-4" />
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-white/[0.12] bg-white/[0.03] px-4 font-mono text-xs text-zinc-200 transition-colors hover:border-white/[0.24] hover:bg-white/[0.06]"
            >
              {copied ? (
                <>
                  <Check className="size-3.5 text-emerald-400" />
                  <span className="text-emerald-300">Email copied</span>
                </>
              ) : (
                <>
                  <Copy className="size-3.5 text-zinc-400" />
                  <span>{PROFILE.email}</span>
                </>
              )}
            </button>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-2.5">
            <a
              href={PROFILE.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap text-xs text-zinc-400 transition-colors hover:text-zinc-100"
            >
              <FaGithub className="size-4" />
              GitHub
            </a>
            <span className="h-3 w-px bg-white/[0.12]" />
            <a
              href={PROFILE.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap text-xs text-zinc-400 transition-colors hover:text-zinc-100"
            >
              <FaLinkedin className="size-4" />
              LinkedIn
            </a>
            <span className="hidden h-3 w-px bg-white/[0.12] sm:block" />
            <a
              href={PROFILE.socials.playStore}
              target="_blank"
              rel="noopener noreferrer"
              className="whitespace-nowrap font-mono text-[11px] text-emerald-400/90 transition-colors hover:text-emerald-300"
            >
              Convertix on Play Store ↗
            </a>
          </div>
        </motion.div>

        {/* Right factual profile snapshot card */}
        <motion.aside
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.1, ease: "easeOut" }}
          className="surface-card relative overflow-hidden rounded-3xl p-6"
        >
          <div className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-emerald-400/45 to-transparent" />

          <div className="flex items-center justify-between border-b border-white/[0.07] pb-4">
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-zinc-400">
              Profile Snapshot
            </span>
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-emerald-300">
              <span className="size-1.5 rounded-full bg-emerald-400" />
              {PROFILE.availability}
            </span>
          </div>

          <dl className="divide-y divide-white/[0.06]">
            {SNAPSHOT_ROWS.map((row) => (
              <div
                key={row.key}
                className="flex items-baseline justify-between gap-4 py-3.5 text-sm"
              >
                <dt className="shrink-0 font-mono text-[11px] text-zinc-500">
                  {row.key}
                </dt>
                <dd className="text-right text-[13px] font-medium text-zinc-200">
                  {row.value}
                </dd>
              </div>
            ))}
          </dl>

          <a
            href={PROFILE.socials.playStore}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 flex items-center justify-between rounded-2xl border border-emerald-500/20 bg-emerald-500/[0.06] px-4 py-3 text-xs transition-colors hover:border-emerald-400/40 hover:bg-emerald-500/[0.11]"
          >
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-emerald-400">
                Latest Shipped App
              </p>
              <p className="mt-0.5 font-medium text-zinc-100">
                Convertix on Google Play
              </p>
            </div>
            <ArrowUpRight className="size-4 text-emerald-300" />
          </a>
        </motion.aside>
      </div>

      {/* Hairline metric strip */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="mt-16 grid grid-cols-2 overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.02] lg:grid-cols-4"
      >
        {METRICS.map((item, idx) => (
          <div
            key={item.label}
            className={`p-5 ${
              idx % 2 === 1 ? "border-l border-white/[0.07]" : ""
            } ${idx >= 2 ? "border-t border-white/[0.07] lg:border-t-0" : ""} ${
              idx > 0 ? "lg:border-l lg:border-white/[0.07]" : ""
            }`}
          >
            <p className="text-lg font-semibold tracking-tight text-zinc-100 sm:text-xl">
              {item.value}
            </p>
            <p className="mt-1 text-xs leading-5 text-zinc-400">{item.label}</p>
          </div>
        ))}
      </motion.div>
    </section>
  );
}
