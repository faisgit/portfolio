"use client";

import { EXPERIENCES } from "@/lib/portfolio";
import { motion } from "framer-motion";
import { BriefcaseBusiness, MapPin } from "lucide-react";

export function ExperienceSection() {
  return (
    <section
      id="experience"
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
            Experience
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-zinc-50 sm:text-4xl">
            Production engineering background.
          </h2>
        </motion.div>

        <div className="space-y-5">
          {EXPERIENCES.map((exp) => (
            <motion.article
              key={exp.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.45 }}
              className="surface-card grid gap-6 rounded-3xl p-6 sm:p-8 md:grid-cols-[240px_1fr]"
            >
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-zinc-400">
                  {exp.period}
                </p>
                {exp.current && (
                  <span className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] text-emerald-300">
                    <span className="size-1.5 rounded-full bg-emerald-400" />
                    Current Role
                  </span>
                )}
                <div className="mt-4 flex items-center gap-1.5 text-xs text-zinc-500">
                  <MapPin className="size-3.5" />
                  {exp.location}
                </div>
              </div>

              <div>
                <div className="flex items-start gap-3">
                  <div className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-xl border border-white/[0.1] bg-white/[0.04] text-emerald-400">
                    <BriefcaseBusiness className="size-4" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-zinc-50 sm:text-2xl">
                      {exp.role}
                    </h3>
                    <p className="mt-0.5 text-sm font-medium text-cyan-300/90">
                      {exp.company}
                    </p>
                  </div>
                </div>

                <p className="mt-5 text-sm leading-7 text-zinc-400 sm:text-[15px]">
                  {exp.summary}
                </p>

                <ul className="mt-5 space-y-2.5 border-l border-white/[0.1] pl-5">
                  {exp.highlights.map((item) => (
                    <li
                      key={item}
                      className="text-sm leading-6 text-zinc-300"
                    >
                      {item}
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap gap-2">
                  {exp.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-zinc-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
