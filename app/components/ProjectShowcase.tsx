"use client";

import { PROJECTS, type ProjectItem } from "@/lib/portfolio";
import { motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, Globe, Smartphone } from "lucide-react";
import { FaGithub } from "react-icons/fa6";

function ProjectCard({
  project,
  index,
}: {
  project: ProjectItem;
  index: number;
}) {
  const displayIndex = project.index ?? String(index + 1).padStart(2, "0");

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.45, delay: (index % 2) * 0.06 }}
      className="surface-card surface-card-hover flex h-full flex-col justify-between rounded-3xl p-6 sm:p-8"
    >
      <div>
        {project.image && (
          <div className="mb-6 overflow-hidden rounded-2xl border border-white/[0.08] bg-black/40">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={project.image}
              alt={`${project.title} screenshot`}
              className="h-56 w-full object-cover object-top"
            />
          </div>
        )}

        <div className="flex flex-wrap items-center gap-2.5">
          <span className="font-mono text-xs text-zinc-500">{displayIndex}</span>
          <span className="h-3 w-px bg-white/[0.12]" />
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-400">
            {project.category}
          </span>
          <span className="ml-auto inline-flex items-center gap-1.5 rounded-full border border-emerald-500/25 bg-emerald-500/[0.08] px-2.5 py-0.5 font-mono text-[10px] text-emerald-300">
            <span className="size-1.5 rounded-full bg-emerald-400" />
            {project.status}
          </span>
        </div>

        <h3 className="mt-5 text-2xl font-semibold tracking-[-0.025em] text-zinc-50 sm:text-[1.7rem]">
          {project.title}
        </h3>
        <p className="mt-1.5 text-sm font-medium text-emerald-300/90">
          {project.subtitle}
        </p>
        <p className="mt-4 text-sm leading-7 text-zinc-400">
          {project.summary}
        </p>

        {project.highlights.length > 0 && (
          <ul className="mt-5 space-y-2.5">
            {project.highlights.map((point) => (
              <li
                key={point}
                className="flex items-start gap-2.5 text-sm leading-6 text-zinc-300"
              >
                <CheckCircle2 className="mt-1 size-4 shrink-0 text-emerald-400/80" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="mt-8 space-y-5">
        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-zinc-300"
            >
              {tag}
            </span>
          ))}
        </div>

        {project.links.length > 0 && (
          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            {project.links.map((link, linkIdx) => {
              const isPrimary = link.kind === "play-store" && linkIdx === 0;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex h-10 items-center gap-2 rounded-full px-4 text-xs font-semibold transition-colors ${
                    isPrimary
                      ? "bg-emerald-400 text-zinc-950 hover:bg-emerald-300"
                      : "border border-white/[0.12] bg-white/[0.04] text-zinc-200 hover:border-white/[0.24] hover:bg-white/[0.08]"
                  }`}
                >
                  {link.kind === "github" && <FaGithub className="size-3.5" />}
                  {link.kind === "play-store" && (
                    <Smartphone className="size-3.5" />
                  )}
                  {link.kind === "live" && <Globe className="size-3.5" />}
                  {link.label}
                  <ArrowUpRight className="size-3.5" />
                </a>
              );
            })}
          </div>
        )}
      </div>
    </motion.article>
  );
}

export function ProjectShowcase() {
  return (
    <section
      id="work"
      className="scroll-mt-20 border-t border-white/[0.07] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.45 }}
          className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
        >
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-emerald-400">
              Selected Work
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-zinc-50 sm:text-4xl">
              Shipped apps &amp; engineering work.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-6 text-zinc-400">
            Published mobile products, open-source native utilities, and
            production platform engineering.
          </p>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2">
          {PROJECTS.map((project, idx) => (
            <ProjectCard key={project.id} project={project} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
