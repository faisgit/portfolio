"use client";

import { SKILL_GROUPS } from "@/lib/portfolio";
import { motion } from "framer-motion";
import { CloudCog, Code2, Database, Smartphone } from "lucide-react";

const GROUP_ICONS = [Smartphone, Code2, Database, CloudCog];

const PRINCIPLES = [
  {
    title: "Offline-first where it matters",
    body: "Keep sensitive files on-device with Hive and local Dart processing instead of shipping unnecessary uploads to a server.",
  },
  {
    title: "Clean native bridges",
    body: "When cross-platform hits OS limits, drop straight into Kotlin services and MethodChannels without compromising UX.",
  },
  {
    title: "Automated releases",
    body: "Pair feature-first architecture and unit tests with GitHub Actions + Fastlane so Play Store shipping stays predictable.",
  },
];

export function StackSection() {
  return (
    <section
      id="stack"
      className="scroll-mt-20 border-t border-white/[0.07] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.45 }}
          className="mb-12"
        >
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-emerald-400">
            Technical Stack
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-zinc-50 sm:text-4xl">
            Tools across mobile, web &amp; backend.
          </h2>
        </motion.div>

        <div className="grid gap-4 md:grid-cols-2">
          {SKILL_GROUPS.map((group, idx) => {
            const Icon = GROUP_ICONS[idx] ?? Code2;
            return (
              <motion.div
                key={group.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                className="surface-card surface-card-hover rounded-2xl p-6"
              >
                <div className="flex items-center gap-3">
                  <div className="flex size-9 items-center justify-center rounded-xl border border-white/[0.1] bg-white/[0.04] text-emerald-400">
                    <Icon className="size-4" />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-zinc-100">
                      {group.title}
                    </h3>
                    <p className="text-xs text-zinc-400">{group.description}</p>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-white/[0.08] bg-black/30 px-2.5 py-1 font-mono text-[11px] text-zinc-200 transition-colors hover:border-emerald-400/35 hover:text-emerald-200"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Engineering Principles Strip */}
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {PRINCIPLES.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              className="rounded-2xl border border-white/[0.07] bg-white/[0.015] p-5"
            >
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-cyan-400/80">
                0{idx + 1} / Approach
              </span>
              <h3 className="mt-2 text-sm font-semibold text-zinc-100">
                {item.title}
              </h3>
              <p className="mt-1.5 text-xs leading-6 text-zinc-400">
                {item.body}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
