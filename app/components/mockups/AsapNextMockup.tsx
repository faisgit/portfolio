"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Database, LayoutDashboard, Server, Smartphone } from "lucide-react";
import { useState } from "react";

type Stage = "after" | "before";

export function AsapNextMockup() {
  const [stage, setStage] = useState<Stage>("after");

  return (
    <div className="w-full overflow-hidden rounded-2xl border border-white/[0.1] bg-[#0b0d10] shadow-[0_24px_80px_rgba(0,0,0,0.55)]">
      {/* Top chrome */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.07] bg-white/[0.02] px-4 py-3">
        <div className="flex items-center gap-2">
          <div className="flex gap-1.5">
            <span className="size-2.5 rounded-full bg-zinc-700" />
            <span className="size-2.5 rounded-full bg-zinc-700" />
            <span className="size-2.5 rounded-full bg-zinc-700" />
          </div>
          <span className="ml-2 font-mono text-[10px] text-zinc-400">
            architecture / migration
          </span>
        </div>

        <div className="flex items-center rounded-lg border border-white/[0.08] bg-black/40 p-0.5 font-mono text-[10px]">
          {(
            [
              { id: "before", label: "Legacy" },
              { id: "after", label: "Migrated Stack" },
            ] as const
          ).map((tab) => {
            const active = stage === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setStage(tab.id)}
                className={`relative rounded-md px-2.5 py-1 transition-colors ${
                  active ? "text-zinc-950 font-semibold" : "text-zinc-400 hover:text-zinc-200"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="asap-stage-pill"
                    className={`absolute inset-0 rounded-md ${
                      tab.id === "after" ? "bg-emerald-400" : "bg-zinc-200"
                    }`}
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Body */}
      <div className="p-5">
        <AnimatePresence mode="wait">
          {stage === "before" ? (
            <motion.div
              key="before"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="space-y-4"
            >
              <div className="grid gap-3 sm:grid-cols-[1fr_auto_1fr] sm:items-center">
                <div className="rounded-xl border border-white/[0.08] bg-white/[0.03] p-3.5">
                  <div className="flex items-center gap-2 text-zinc-200">
                    <Smartphone className="size-4 text-zinc-400" />
                    <span className="text-xs font-medium">FlutterFlow App</span>
                  </div>
                  <p className="mt-1.5 font-mono text-[10px] text-zinc-500">
                    Generated UI & tightly coupled logic
                  </p>
                </div>

                <ArrowRight className="mx-auto hidden size-4 text-zinc-600 sm:block" />

                <div className="rounded-xl border border-white/[0.08] bg-white/[0.03] p-3.5">
                  <div className="flex items-center gap-2 text-zinc-200">
                    <Database className="size-4 text-amber-400/80" />
                    <span className="text-xs font-medium">Firebase BaaS</span>
                  </div>
                  <p className="mt-1.5 font-mono text-[10px] text-zinc-500">
                    Direct client reads & scaling constraints
                  </p>
                </div>
              </div>

              <div className="rounded-xl border border-amber-500/20 bg-amber-500/[0.05] px-3.5 py-2.5 font-mono text-[10.5px] text-amber-200/85">
                Bottlenecks: harder testing, vendor lock-in, limited custom API & admin workflows.
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="after"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="space-y-4"
            >
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-emerald-500/25 bg-emerald-500/[0.05] p-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex min-w-0 items-center gap-2 text-zinc-100">
                      <Smartphone className="size-4 shrink-0 text-emerald-400" />
                      <span className="truncate text-xs font-semibold">Flutter Mobile App</span>
                    </div>
                    <span className="shrink-0 whitespace-nowrap font-mono text-[9px] text-emerald-300">BLoC / Cubit</span>
                  </div>
                  <p className="mt-1.5 font-mono text-[10px] text-zinc-400">
                    Clean architecture · Provider, BLoC & Cubit
                  </p>
                </div>

                <div className="rounded-xl border border-cyan-500/25 bg-cyan-500/[0.05] p-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex min-w-0 items-center gap-2 text-zinc-100">
                      <LayoutDashboard className="size-4 shrink-0 text-cyan-400" />
                      <span className="truncate text-xs font-semibold">Admin Panel</span>
                    </div>
                    <span className="shrink-0 whitespace-nowrap font-mono text-[9px] text-cyan-300">Responsive</span>
                  </div>
                  <p className="mt-1.5 font-mono text-[10px] text-zinc-400">
                    Internal operations & live management UI
                  </p>
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-[1fr_auto_1fr] sm:items-center">
                <div className="rounded-xl border border-white/[0.09] bg-white/[0.03] p-3.5">
                  <div className="flex items-center gap-2 text-zinc-100">
                    <Server className="size-4 text-emerald-400" />
                    <span className="text-xs font-semibold">Express.js REST API</span>
                  </div>
                  <p className="mt-1.5 font-mono text-[10px] text-zinc-400">
                    Structured endpoints & business logic
                  </p>
                </div>

                <ArrowRight className="mx-auto hidden size-4 text-emerald-400/70 sm:block" />

                <div className="rounded-xl border border-white/[0.09] bg-white/[0.03] p-3.5">
                  <div className="flex items-center gap-2 text-zinc-100">
                    <Database className="size-4 text-cyan-400" />
                    <span className="text-xs font-semibold">MongoDB</span>
                  </div>
                  <p className="mt-1.5 font-mono text-[10px] text-zinc-400">
                    Scalable document storage & queries
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 pt-0.5 font-mono text-[10px] text-emerald-300/90">
                <span className="rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-0.5">
                  ● Custom REST API layer
                </span>
                <span className="rounded-full border border-cyan-500/25 bg-cyan-500/10 px-2.5 py-0.5 text-cyan-300/90">
                  ● Full ownership of UI & data
                </span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
