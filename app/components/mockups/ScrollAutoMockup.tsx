"use client";

import { Activity, Pause, Play, Volume2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const FEED_LINES = [
  "AutoScrollService.kt · Accessibility event active",
  "Hardware shortcut: Volume Down ×2 detected",
  "Dispatching smooth native swipe gesture",
  "Reading mode: News / X / Reddit / E-books",
  "Quick Settings tile synced via MethodChannel",
  "Dynamic stroke interval matched to slider",
  "Zero root access required on Android 13/14",
  "Hands-free continuous reading in progress",
];

export function ScrollAutoMockup({ compact = false }: { compact?: boolean }) {
  const [enabled, setEnabled] = useState(true);
  const [intervalSec, setIntervalSec] = useState(1.5);
  const feedRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!enabled) return;
    const el = feedRef.current;
    if (!el) return;

    const pxPerTick = Math.max(0.45, 2.2 / intervalSec);
    const id = window.setInterval(() => {
      if (!el) return;
      el.scrollTop += pxPerTick;
      if (el.scrollTop + el.clientHeight >= el.scrollHeight - 2) {
        el.scrollTop = 0;
      }
    }, 30);

    return () => window.clearInterval(id);
  }, [enabled, intervalSec]);

  return (
    <div
      className={`relative mx-auto w-full rounded-[2rem] border border-white/[0.12] bg-[#0b0d10] p-2.5 shadow-[0_24px_80px_rgba(0,0,0,0.65)] ${
        compact ? "max-w-[292px]" : "max-w-[304px]"
      }`}
    >
      <div className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400/50 to-transparent" />

      <div className="overflow-hidden rounded-[1.5rem] border border-white/[0.06] bg-[#101318]">
        {/* Status bar */}
        <div className="flex items-center justify-between px-4 pt-2.5 pb-1.5 font-mono text-[10px] text-zinc-400">
          <span>9:41</span>
          <span className="h-3.5 w-16 rounded-full bg-black/80 ring-1 ring-white/[0.08]" />
          <span className="text-cyan-400">Kotlin</span>
        </div>

        {/* App Header */}
        <div className="flex items-center justify-between border-b border-white/[0.06] px-4 py-2.5">
          <div>
            <p className="text-[13px] font-semibold tracking-tight text-zinc-100">Scroll Auto</p>
            <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-zinc-500">
              AccessibilityService
            </p>
          </div>
          <span
            className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 font-mono text-[9px] font-medium ${
              enabled
                ? "border-emerald-500/30 bg-emerald-500/12 text-emerald-300"
                : "border-zinc-700 bg-zinc-800/80 text-zinc-400"
            }`}
          >
            <Activity className="size-2.5" />
            {enabled ? "ENABLED" : "PAUSED"}
          </span>
        </div>

        <div className="space-y-3 p-3.5">
          {/* Speed Slider */}
          <div className="rounded-xl border border-white/[0.07] bg-white/[0.025] p-3">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[9.5px] uppercase tracking-[0.1em] text-zinc-400">
                Swipe Pace
              </span>
              <span className="font-mono text-[11px] font-semibold text-cyan-300">
                {intervalSec.toFixed(1)}s
              </span>
            </div>
            <input
              type="range"
              min={0.5}
              max={4.0}
              step={0.5}
              value={intervalSec}
              onChange={(e) => setIntervalSec(Number(e.target.value))}
              aria-label="Scroll pace interval in seconds"
              className="mt-2 h-1.5 w-full cursor-pointer appearance-none rounded-full bg-white/[0.1] accent-cyan-400"
            />
            <div className="mt-1 flex justify-between font-mono text-[8.5px] text-zinc-500">
              <span>0.5s fast</span>
              <span>4.0s slow</span>
            </div>
          </div>

          {/* Hardware Volume Shortcut */}
          <div className="flex items-center justify-between rounded-xl border border-white/[0.06] bg-black/30 px-3 py-2">
            <span className="inline-flex items-center gap-1.5 text-[10.5px] text-zinc-300">
              <Volume2 className="size-3.5 text-cyan-400" />
              Vol Down ×2
            </span>
            <button
              type="button"
              onClick={() => setEnabled((prev) => !prev)}
              className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-[10px] font-semibold transition-colors ${
                enabled
                  ? "bg-emerald-400 text-zinc-950 hover:bg-emerald-300"
                  : "bg-white/[0.1] text-zinc-200 hover:bg-white/[0.16]"
              }`}
            >
              {enabled ? <Pause className="size-2.5" /> : <Play className="size-2.5" />}
              {enabled ? "Pause" : "Start"}
            </button>
          </div>

          {/* Live Auto-Scrolling Preview Feed */}
          <div className="overflow-hidden rounded-xl border border-white/[0.06] bg-[#0a0c0f]">
            <div className="flex items-center justify-between border-b border-white/[0.05] px-2.5 py-1 font-mono text-[8.5px] uppercase tracking-[0.12em] text-zinc-500">
              <span>Live Preview Feed</span>
              <span className={enabled ? "text-emerald-400" : "text-zinc-600"}>
                {enabled ? "● scrolling" : "○ idle"}
              </span>
            </div>
            <div
              ref={feedRef}
              className={`no-scrollbar space-y-1.5 overflow-hidden px-2.5 py-2 ${
                compact ? "h-24" : "h-28"
              }`}
            >
              {[...FEED_LINES, ...FEED_LINES].map((line, idx) => (
                <div
                  key={`${idx}-${line}`}
                  className="rounded-lg border border-white/[0.04] bg-white/[0.03] px-2.5 py-1.5 font-mono text-[9px] leading-relaxed text-zinc-400"
                >
                  <span className="mr-1.5 text-cyan-400/70">
                    {String((idx % FEED_LINES.length) + 1).padStart(2, "0")}
                  </span>
                  {line}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
