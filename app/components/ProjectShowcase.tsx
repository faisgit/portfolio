"use client";

import { PROJECTS, type MockupKind, type ProjectItem } from "@/lib/portfolio";
import { motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, Smartphone } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import { AsapNextMockup } from "./mockups/AsapNextMockup";
import { ConvertixMockup } from "./mockups/ConvertixMockup";
import { ScrollAutoMockup } from "./mockups/ScrollAutoMockup";
import { TodyMockup } from "./mockups/TodyMockup";

function ProjectMockup({ kind }: { kind: MockupKind }) {
  switch (kind) {
    case "convertix":
      return <ConvertixMockup />;
    case "scroll-auto":
      return <ScrollAutoMockup />;
    case "tody":
      return <TodyMockup />;
    case "asap-next":
      return <AsapNextMockup />;
  }
}

function ProjectMeta({
  project,
  displayIndex,
}: {
  project: ProjectItem;
  displayIndex: string;
}) {
  return (
    <div className="flex h-full flex-col justify-between">
      <div>
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="font-mono text-xs text-zinc-500">
            {project.index ?? displayIndex}
          </span>
          <span className="h-3 w-px bg-white/[0.12]" />
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-400">
            {project.category}
          </span>
          <span className="ml-auto inline-flex items-center gap-1.5 rounded-full border border-emerald-500/25 bg-emerald-500/[0.08] px-2.5 py-0.5 font-mono text-[10px] text-emerald-300">
            <span className="size-1.5 rounded-full bg-emerald-400" />
            {project.status}
          </span>
        </div>

        <h3 className="mt-5 text-2xl font-semibold tracking-[-0.025em] text-zinc-50 sm:text-3xl">
          {project.title}
        </h3>
        <p className="mt-2 text-sm font-medium text-emerald-300/90">
          {project.subtitle}
        </p>
        <p className="mt-4 text-sm leading-7 text-zinc-400 sm:text-[15px]">
          {project.summary}
        </p>

        {project.highlights.length > 0 && (
          <ul className="mt-6 space-y-2.5">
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
            {project.links.map((link) => {
              const isPrimary = link.kind === "play-store";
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
                  {link.label}
                  <ArrowUpRight className="size-3.5" />
                </a>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

export function ProjectShowcase() {
  const withMockup = PROJECTS.filter((p) => Boolean(p.mockup));
  const extraProjects = PROJECTS.filter((p) => !p.mockup);

  const featuredMockups = withMockup.filter((p) => p.featured);
  const pairMockups = withMockup.filter((p) => !p.featured);

  const formatIdx = (project: ProjectItem) => {
    const pos = PROJECTS.indexOf(project);
    return String(pos + 1).padStart(2, "0");
  };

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
              Real products, interactive previews.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-6 text-zinc-400">
            Shipped apps, open-source native utilities, and production platform
            engineering. Every preview below is interactive.
          </p>
        </motion.div>

        <div className="space-y-6">
          {/* Top flagship (first featured mockup) */}
          {featuredMockups[0] && featuredMockups[0].mockup && (
            <motion.article
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.5 }}
              className="surface-card surface-card-hover grid gap-10 rounded-3xl p-6 sm:p-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:p-10"
            >
              <ProjectMeta
                project={featuredMockups[0]}
                displayIndex={formatIdx(featuredMockups[0])}
              />
              <div className="relative rounded-2xl border border-white/[0.06] bg-[radial-gradient(circle_at_50%_0%,rgba(16,185,129,0.12),transparent_65%),rgba(255,255,255,0.015)] p-6 sm:p-8">
                <ProjectMockup kind={featuredMockups[0].mockup} />
              </div>
            </motion.article>
          )}

          {/* Side-by-side mockup cards */}
          {pairMockups.length > 0 && (
            <div className="grid gap-6 lg:grid-cols-2">
              {pairMockups.map((project, idx) => (
                <motion.article
                  key={project.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{ duration: 0.5, delay: idx * 0.08 }}
                  className="surface-card surface-card-hover flex flex-col justify-between gap-8 rounded-3xl p-6 sm:p-8"
                >
                  {project.mockup && (
                    <div
                      className={`rounded-2xl border border-white/[0.06] p-5 sm:p-6 ${
                        idx % 2 === 0
                          ? "bg-[radial-gradient(circle_at_50%_0%,rgba(6,182,212,0.12),transparent_65%),rgba(255,255,255,0.015)]"
                          : "bg-[radial-gradient(circle_at_50%_0%,rgba(16,185,129,0.1),transparent_65%),rgba(255,255,255,0.015)]"
                      }`}
                    >
                      <ProjectMockup kind={project.mockup} />
                    </div>
                  )}
                  <ProjectMeta
                    project={project}
                    displayIndex={formatIdx(project)}
                  />
                </motion.article>
              ))}
            </div>
          )}

          {/* Remaining featured mockups */}
          {featuredMockups.slice(1).map((project) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.5 }}
              className="surface-card surface-card-hover grid gap-10 rounded-3xl p-6 sm:p-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:p-10"
            >
              <ProjectMeta
                project={project}
                displayIndex={formatIdx(project)}
              />
              {project.mockup && (
                <div className="relative rounded-2xl border border-white/[0.06] bg-[radial-gradient(circle_at_50%_100%,rgba(6,182,212,0.1),transparent_65%),rgba(255,255,255,0.015)] p-4 sm:p-6">
                  <ProjectMockup kind={project.mockup} />
                </div>
              )}
            </motion.article>
          ))}

          {/* Auto-rendered grid for any additional projects added to lib/portfolio.ts */}
          {extraProjects.length > 0 && (
            <div className="pt-8">
              <div className="mb-6 flex items-center gap-3">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-400">
                  More Projects
                </p>
                <span className="h-px flex-1 bg-white/[0.08]" />
              </div>
              <div className="grid gap-6 md:grid-cols-2">
                {extraProjects.map((project, idx) => (
                  <motion.article
                    key={project.id}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: "some" }}
                    transition={{ duration: 0.45, delay: idx * 0.06 }}
                    className="surface-card surface-card-hover flex flex-col gap-6 rounded-3xl p-6 sm:p-8"
                  >
                    {project.image && (
                      <div className="overflow-hidden rounded-2xl border border-white/[0.08] bg-black/40">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={project.image}
                          alt={`${project.title} preview`}
                          className="h-52 w-full object-cover object-top"
                        />
                      </div>
                    )}
                    <ProjectMeta
                      project={project}
                      displayIndex={formatIdx(project)}
                    />
                  </motion.article>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
