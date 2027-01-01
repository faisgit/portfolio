"use client";

import { Check, Cloud, Plus } from "lucide-react";
import { useState } from "react";

interface Task {
  id: number;
  title: string;
  tag: string;
  done: boolean;
}

const INITIAL_TASKS: Task[] = [
  { id: 1, title: "Push Convertix 1.0.4 build", tag: "Release", done: true },
  { id: 2, title: "Review PR for BLoC refactor", tag: "Work", done: false },
  { id: 3, title: "Sync Appwrite auth session", tag: "Backend", done: false },
];

export function TodyMockup({ compact = false }: { compact?: boolean }) {
  const [tasks, setTasks] = useState<Task[]>(INITIAL_TASKS);
  const [draft, setDraft] = useState("");

  const toggle = (id: number) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
    );
  };

  const addTask = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = draft.trim();
    if (!trimmed) return;
    setTasks((prev) => [
      { id: Date.now(), title: trimmed, tag: "Today", done: false },
      ...prev.slice(0, 3),
    ]);
    setDraft("");
  };

  const completed = tasks.filter((t) => t.done).length;

  return (
    <div
      className={`relative mx-auto w-full rounded-[2rem] border border-white/[0.12] bg-[#0b0d10] p-2.5 shadow-[0_24px_80px_rgba(0,0,0,0.65)] ${
        compact ? "max-w-[292px]" : "max-w-[304px]"
      }`}
    >
      <div className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-emerald-400/40 to-transparent" />

      <div className="overflow-hidden rounded-[1.5rem] border border-white/[0.06] bg-[#101318]">
        {/* Status bar */}
        <div className="flex items-center justify-between px-4 pt-2.5 pb-1.5 font-mono text-[10px] text-zinc-400">
          <span>9:41</span>
          <span className="h-3.5 w-16 rounded-full bg-black/80 ring-1 ring-white/[0.08]" />
          <span className="inline-flex items-center gap-1 text-emerald-400">
            <Cloud className="size-2.5" /> Synced
          </span>
        </div>

        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/[0.06] px-4 py-2.5">
          <div>
            <p className="text-[13px] font-semibold tracking-tight text-zinc-100">Tody.app</p>
            <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-zinc-500">
              Appwrite Cloud · Provider
            </p>
          </div>
          <span className="rounded-full border border-white/[0.08] bg-white/[0.04] px-2 py-0.5 font-mono text-[10px] text-zinc-300">
            {completed}/{tasks.length}
          </span>
        </div>

        <div className="space-y-2.5 p-3.5">
          {/* Quick add */}
          <form onSubmit={addTask} className="flex gap-1.5">
            <input
              type="text"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="Capture a task..."
              className="h-8 min-w-0 flex-1 rounded-xl border border-white/[0.08] bg-black/35 px-2.5 text-[11px] text-zinc-100 placeholder:text-zinc-500 focus:border-emerald-400/50 focus:outline-none"
            />
            <button
              type="submit"
              aria-label="Add task"
              className="flex size-8 shrink-0 items-center justify-center rounded-xl bg-emerald-400 text-zinc-950 transition-colors hover:bg-emerald-300"
            >
              <Plus className="size-3.5" />
            </button>
          </form>

          {/* Task list */}
          <div className="space-y-1.5">
            {tasks.map((task) => (
              <button
                key={task.id}
                type="button"
                onClick={() => toggle(task.id)}
                className={`flex w-full items-center gap-2.5 rounded-xl border px-2.5 py-2 text-left transition-colors ${
                  task.done
                    ? "border-emerald-500/20 bg-emerald-500/[0.06]"
                    : "border-white/[0.06] bg-white/[0.025] hover:border-white/[0.14]"
                }`}
              >
                <span
                  className={`flex size-4 shrink-0 items-center justify-center rounded-md border transition-colors ${
                    task.done
                      ? "border-emerald-400 bg-emerald-400 text-zinc-950"
                      : "border-zinc-600 bg-transparent"
                  }`}
                >
                  {task.done && <Check className="size-2.5 stroke-[3]" />}
                </span>
                <span
                  className={`min-w-0 flex-1 truncate text-[11px] ${
                    task.done ? "text-zinc-500 line-through" : "text-zinc-200"
                  }`}
                >
                  {task.title}
                </span>
                <span className="shrink-0 rounded-md bg-white/[0.05] px-1.5 py-0.5 font-mono text-[8.5px] text-zinc-400">
                  {task.tag}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
