"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  CheckCircle2,
  FileArchive,
  FileImage,
  FileText,
  History,
  Lock,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { useEffect, useState } from "react";

type ModeId = "img-to-pdf" | "pdf-to-jpg" | "zip";

interface ConverterMode {
  id: ModeId;
  label: string;
  inputSample: string;
  outputSample: string;
  sizeBefore: string;
  sizeAfter: string;
  durationMs: number;
  icon: typeof FileText;
}

const MODES: ConverterMode[] = [
  {
    id: "img-to-pdf",
    label: "Img → PDF",
    inputSample: "scan_01.png, scan_02.jpg",
    outputSample: "merged_notes.pdf",
    sizeBefore: "4.2 MB",
    sizeAfter: "1.8 MB",
    durationMs: 900,
    icon: FileText,
  },
  {
    id: "pdf-to-jpg",
    label: "PDF → JPG",
    inputSample: "contract_v3.pdf (4 pages)",
    outputSample: "contract_pages.zip",
    sizeBefore: "3.1 MB",
    sizeAfter: "2.4 MB",
    durationMs: 1100,
    icon: FileImage,
  },
  {
    id: "zip",
    label: "ZIP Archive",
    inputSample: "assets_bundle (6 files)",
    outputSample: "assets_bundle.zip",
    sizeBefore: "9.6 MB",
    sizeAfter: "4.1 MB",
    durationMs: 850,
    icon: FileArchive,
  },
];

export function ConvertixMockup({ compact = false }: { compact?: boolean }) {
  const [activeMode, setActiveMode] = useState<ModeId>("img-to-pdf");
  const [phase, setPhase] = useState<"idle" | "running" | "done">("idle");
  const [progress, setProgress] = useState(0);
  const [recentHistory, setRecentHistory] = useState<string[]>([
    "merged_notes.pdf · On-device",
    "receipts_q4.zip · On-device",
  ]);

  const current = MODES.find((m) => m.id === activeMode) ?? MODES[0];
  const CurrentIcon = current.icon;

  useEffect(() => {
    if (phase !== "running") return;
    const step = 100 / (current.durationMs / 40);
    const timer = window.setInterval(() => {
      setProgress((prev) => {
        const next = Math.min(prev + step, 100);
        if (next >= 100) {
          window.clearInterval(timer);
          setPhase("done");
          setRecentHistory((h) => [
            `${current.outputSample} · Just now`,
            ...h.filter((item) => !item.startsWith(current.outputSample)),
          ].slice(0, 2));
        }
        return next;
      });
    }, 40);
    return () => window.clearInterval(timer);
  }, [phase, current.durationMs, current.outputSample]);

  const handleSelectMode = (id: ModeId) => {
    setActiveMode(id);
    setPhase("idle");
    setProgress(0);
  };

  const handleConvert = () => {
    if (phase === "running") return;
    setProgress(8);
    setPhase("running");
  };

  return (
    <div
      className={`relative mx-auto w-full rounded-[2rem] border border-white/[0.12] bg-[#0b0d10] p-2.5 shadow-[0_24px_80px_rgba(0,0,0,0.65)] ${
        compact ? "max-w-[292px]" : "max-w-[310px]"
      }`}
    >
      {/* Subtle outer sheen */}
      <div className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-emerald-400/50 to-transparent" />

      <div className="relative overflow-hidden rounded-[1.5rem] border border-white/[0.06] bg-[#101318]">
        {/* Notch / Status bar */}
        <div className="flex items-center justify-between px-4 pt-2.5 pb-1.5 font-mono text-[10px] text-zinc-400">
          <span>9:41</span>
          <span className="h-3.5 w-16 rounded-full bg-black/80 ring-1 ring-white/[0.08]" />
          <span className="inline-flex items-center gap-1 text-emerald-400">
            <Lock className="size-2.5" /> Offline
          </span>
        </div>

        {/* App Header */}
        <div className="flex items-center justify-between border-b border-white/[0.06] px-4 py-2.5">
          <div>
            <p className="text-[13px] font-semibold tracking-tight text-zinc-100">Convertix</p>
            <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-zinc-500">
              Local Engine · Hive
            </p>
          </div>
          <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2 py-0.5 font-mono text-[9px] text-emerald-300">
            <ShieldCheck className="size-2.5" /> 0 uploads
          </span>
        </div>

        {/* Mode Switcher */}
        <div className="px-3.5 pt-3">
          <div className="grid grid-cols-3 gap-1 rounded-xl border border-white/[0.06] bg-black/35 p-1">
            {MODES.map((mode) => {
              const active = mode.id === activeMode;
              return (
                <button
                  key={mode.id}
                  type="button"
                  onClick={() => handleSelectMode(mode.id)}
                  className={`relative rounded-lg px-1.5 py-1.5 text-[10px] font-medium transition-colors ${
                    active ? "text-zinc-950" : "text-zinc-400 hover:text-zinc-200"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId={compact ? "convertix-tab-hero" : "convertix-tab-card"}
                      className="absolute inset-0 rounded-lg bg-emerald-400"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span className="relative z-10">{mode.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Converter Body */}
        <div className="p-3.5">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18 }}
              className="rounded-2xl border border-dashed border-white/[0.12] bg-white/[0.025] p-3.5"
            >
              <div className="flex items-start gap-2.5">
                <div className="flex size-9 shrink-0 items-center justify-center rounded-xl border border-emerald-400/20 bg-emerald-500/10 text-emerald-400">
                  <CurrentIcon className="size-4" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[11px] font-medium text-zinc-100">
                    {current.inputSample}
                  </p>
                  <p className="mt-0.5 font-mono text-[9.5px] text-zinc-500">
                    {current.sizeBefore} → {current.sizeAfter} est.
                  </p>
                </div>
              </div>

              {/* Progress / Status */}
              <div className="mt-3">
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/[0.06]">
                  <motion.div
                    className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400"
                    animate={{ width: `${phase === "idle" ? 0 : progress}%` }}
                    transition={{ duration: 0.08 }}
                  />
                </div>
                <div className="mt-1.5 flex items-center justify-between font-mono text-[9.5px]">
                  <span className={phase === "done" ? "text-emerald-400" : "text-zinc-500"}>
                    {phase === "idle" && "Ready locally"}
                    {phase === "running" && `Processing... ${Math.round(progress)}%`}
                    {phase === "done" && (
                      <span className="inline-flex items-center gap-1">
                        <CheckCircle2 className="size-2.5" /> Saved {current.outputSample}
                      </span>
                    )}
                  </span>
                  <span className="text-zinc-600">{current.label}</span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleConvert}
                disabled={phase === "running"}
                className="mt-3 flex h-8 w-full items-center justify-center gap-1.5 rounded-xl bg-zinc-100 text-[11px] font-semibold text-zinc-950 transition-colors hover:bg-emerald-300 disabled:opacity-60"
              >
                <Sparkles className="size-3" />
                {phase === "running"
                  ? "Converting on device..."
                  : phase === "done"
                    ? "Run again"
                    : "Convert locally"}
              </button>
            </motion.div>
          </AnimatePresence>

          {/* Local History */}
          {!compact && (
            <div className="mt-3 rounded-xl border border-white/[0.06] bg-black/25 p-2.5">
              <div className="mb-1.5 flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.12em] text-zinc-500">
                <History className="size-2.5" /> Hive History
              </div>
              <div className="space-y-1">
                {recentHistory.map((item) => (
                  <div
                    key={item}
                    className="flex items-center justify-between rounded-lg bg-white/[0.03] px-2 py-1 font-mono text-[9.5px] text-zinc-300"
                  >
                    <span className="truncate">{item.split(" · ")[0]}</span>
                    <span className="ml-2 shrink-0 text-emerald-400/80">
                      {item.split(" · ")[1]}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Bottom Floating Pill Nav */}
        <div className="px-6 pb-3 pt-0.5">
          <div className="flex items-center justify-around rounded-full border border-white/[0.08] bg-[#0b0d10]/90 py-1.5 font-mono text-[9px] text-zinc-500">
            <span className="text-emerald-400">Home</span>
            <span>History</span>
            <span>Theme</span>
          </div>
        </div>
      </div>
    </div>
  );
}
