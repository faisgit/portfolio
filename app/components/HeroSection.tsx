"use client";

import { METRICS, PROFILE } from "@/lib/portfolio";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowDownRight, Check, Copy, MapPin } from "lucide-react";
import { useState } from "react";
import { FaGithub, FaLinkedin } from "react-icons/fa6";
import { ConvertixMockup } from "./mockups/ConvertixMockup";
import { ScrollAutoMockup } from "./mockups/ScrollAutoMockup";
import { TodyMockup } from "./mockups/TodyMockup";

type PreviewId = "convertix" | "scroll-auto" | "tody";

const PREVIEW_TABS: { id: PreviewId; label: string; tag: string }[] = [
  { id: "convertix", label: "Convertix", tag: "Play Store" },
  { id: "scroll-auto", label: "Scroll Auto", tag: "Kotlin" },
  { id: "tody", label: "Tody.app", tag: "Appwrite" },
];

export function HeroSection() {
  const [preview, setPreview] = useState<PreviewId>("convertix");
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
      className="relative mx-auto max-w-6xl px-5 pb-16 pt-28 sm:px-6 sm:pb-24 sm:pt-32 lg:px-8"
    >
      <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10">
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

        {/* Right interactive preview deck */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.1, ease: "easeOut" }}
          className="relative flex flex-col items-center"
        >
          {/* Ambient glow behind device */}
          <div className="pointer-events-none absolute -inset-4 rounded-full bg-[radial-gradient(circle_at_50%_45%,rgba(16,185,129,0.14),rgba(6,182,212,0.06)_45%,transparent_72%)] blur-2xl" />

          {/* Preview switcher pills */}
          <div className="relative z-10 mb-4 flex items-center gap-1 rounded-full border border-white/[0.1] bg-[#0e1014]/90 p-1 backdrop-blur">
            {PREVIEW_TABS.map((tab) => {
              const active = preview === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setPreview(tab.id)}
                  className={`relative rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
                    active ? "text-zinc-950" : "text-zinc-400 hover:text-zinc-200"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="hero-preview-pill"
                      className="absolute inset-0 rounded-full bg-zinc-100"
                      transition={{ type: "spring", stiffness: 400, damping: 32 }}
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-1.5">
                    {tab.label}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="relative z-10 w-full min-h-[372px] flex items-start justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={preview}
                initial={{ opacity: 0, y: 10, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.98 }}
                transition={{ duration: 0.22 }}
                className="w-full"
              >
                {preview === "convertix" && <ConvertixMockup compact />}
                {preview === "scroll-auto" && <ScrollAutoMockup compact />}
                {preview === "tody" && <TodyMockup compact />}
              </motion.div>
            </AnimatePresence>
          </div>

          <p className="relative z-10 mt-3 font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-500">
            Interactive app preview — click inside
          </p>
        </motion.div>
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
