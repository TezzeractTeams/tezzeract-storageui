"use client";

import { useEffect, useRef, useState } from "react";
import { Check } from "lucide-react";
import type { TeamPage } from "@/lib/teams";
import { TEAM_ICONS } from "@/components/landing/teamIcons";
import { scrollToElement } from "@/lib/scroll";

// The signature section of a team page, as a short quiz (after This Is Sleep's one-question-at-a-time
// layout): each moment from the week is a question with two answers, the usual workaround and the
// ToteDrive way. Answering reveals the ToteDrive way and glides the page down to the next day.
// Every question stays reachable by plain scrolling, and the answers are in the HTML for search.

type Choice = "usual" | "tote";

export default function TeamWeek({ week }: { week: TeamPage["week"] }) {
  const [answers, setAnswers] = useState<(Choice | null)[]>(() => week.map(() => null));
  const blocks = useRef<(HTMLLIElement | null)[]>([]);
  const done = answers.filter(Boolean).length;

  // The glide to the next day waits while the mouse is over the answers, so people can read the
  // ToteDrive way at their own pace; it goes shortly after they move away.
  const pending = useRef<{ from: number; target: HTMLElement } | null>(null);
  const hovered = useRef<number | null>(null);
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const schedule = (delay: number) => {
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => {
      const job = pending.current;
      pending.current = null;
      const from = job && blocks.current[job.from];
      if (!job || !from) return;
      // Skip it if they have already scrolled away from the question they answered.
      const box = from.getBoundingClientRect();
      if (box.bottom < 0 || box.top > window.innerHeight) return;
      scrollToElement(job.target);
      job.target.querySelector<HTMLElement>("[data-question]")?.focus({ preventScroll: true });
    }, delay);
  };

  const answer = (i: number, choice: Choice) => {
    if (answers[i]) return;
    setAnswers((prev) => prev.map((a, j) => (j === i ? choice : a)));
    const next = answers.findIndex((a, j) => j > i && !a);
    const target = blocks.current[next] ?? blocks.current[week.length];
    if (!target) return;
    pending.current = { from: i, target };
    if (hovered.current !== i) schedule(1400);
  };

  const hold = (i: number) => (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    hovered.current = i;
    window.clearTimeout(timer.current);
  };
  const release = (i: number) => (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    hovered.current = null;
    if (pending.current?.from === i) schedule(900);
  };

  return (
    <div className="mx-auto mt-12 max-w-5xl xl:max-w-6xl">
      {/* Progress: one dash per day, filled once answered. */}
      <div className="sticky top-[84px] z-10 mx-auto mb-4 flex w-fit items-center gap-3 rounded-full border border-white/10 bg-[rgba(17,17,17,0.85)] px-4 py-2 backdrop-blur-[10px]">
        <span className="text-xs font-medium tabular-nums text-white/60">
          {done}/{week.length}
        </span>
        <span aria-hidden className="flex gap-1.5">
          {answers.map((a, i) => (
            <span
              key={i}
              className={`h-1 w-6 rounded-full transition-colors duration-500 ${a ? "bg-[#00A9EE]" : "bg-white/15"}`}
            />
          ))}
        </span>
      </div>

      <ol>
        {week.map((item, i) => {
          const Icon = TEAM_ICONS[item.icon];
          const picked = answers[i];
          // Alternate which side the ToteDrive answer sits on, so it isn't always the same button.
          const options: { key: Choice; label: string }[] =
            i % 2 === 0
              ? [
                  { key: "usual", label: item.usual },
                  { key: "tote", label: item.feature },
                ]
              : [
                  { key: "tote", label: item.feature },
                  { key: "usual", label: item.usual },
                ];

          return (
            <li
              key={item.day}
              ref={(el) => {
                blocks.current[i] = el;
              }}
              className="grid gap-8 border-t border-white/10 py-14 md:min-h-[62vh] md:grid-cols-[1.1fr_1fr] md:items-center md:gap-14 md:py-20"
            >
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#00A9EE]">
                  {item.day}
                  <span className="ml-3 tabular-nums text-white/40">
                    {i + 1}/{week.length}
                  </span>
                </p>
                <h3
                  data-question
                  tabIndex={-1}
                  className="mt-4 text-2xl font-light leading-[1.2] tracking-tight text-white outline-none sm:text-3xl md:text-[38px]"
                >
                  {item.moment}
                </h3>
              </div>

              <div onPointerEnter={hold(i)} onPointerLeave={release(i)}>
                <p id={`q-${i}`} className="text-sm font-medium text-white/50">
                  What do you do?
                </p>
                <div role="group" aria-labelledby={`q-${i}`} className="mt-3 grid gap-3">
                  {options.map((o) => {
                    const chosen = picked === o.key;
                    const isTote = o.key === "tote";
                    const state = !picked
                      ? "border-white/10 bg-white/[0.03] hover:border-[#00A9EE]/60 hover:bg-white/[0.06]"
                      : isTote
                        ? "border-[#00A9EE]/70 bg-[#00A9EE]/10"
                        : chosen
                          ? "border-white/25 bg-white/[0.04] opacity-70"
                          : "border-white/10 opacity-40";
                    return (
                      <button
                        key={o.key}
                        type="button"
                        aria-pressed={chosen}
                        aria-disabled={Boolean(picked) || undefined}
                        onClick={() => answer(i, o.key)}
                        className={`flex w-full items-center gap-4 rounded-2xl border px-5 py-4 text-left transition-[border-color,background-color,opacity] duration-300 ${state} ${picked ? "cursor-default" : "cursor-pointer"}`}
                      >
                        <span
                          aria-hidden
                          className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border transition-colors duration-300 ${
                            picked && isTote ? "border-[#00A9EE] bg-[#00A9EE] text-[#0b1220]" : chosen ? "border-white/60" : "border-white/30"
                          }`}
                        >
                          {picked && isTote ? <Check className="h-3.5 w-3.5" strokeWidth={3} /> : chosen ? <span className="h-2 w-2 rounded-full bg-white/70" /> : null}
                        </span>
                        <span className="text-base font-light leading-snug text-white/90">{o.label}</span>
                      </button>
                    );
                  })}
                </div>

                {/* The ToteDrive way. In the page from the start (for search and screen readers once
                    answered), opened by animating its row height. */}
                <div
                  aria-live="polite"
                  className={`grid transition-[grid-template-rows,opacity] duration-500 ease-out motion-reduce:transition-none ${
                    picked ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden" inert={!picked}>
                    <div className="mt-4 rounded-2xl border border-white/10 bg-[linear-gradient(135deg,rgba(0,55,138,0.35)_0%,rgba(19,19,19,0)_100%)] p-5">
                      <p className="text-sm font-light text-white/60">
                        {picked === "tote" ? "Exactly. That's the ToteDrive way." : "That's what most teams do. Here's the ToteDrive way:"}
                      </p>
                      <div className="mt-3 flex items-start gap-3">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#00A9EE]/15 text-[#00A9EE]">
                          <Icon aria-hidden className="h-[18px] w-[18px]" />
                        </span>
                        <div>
                          <p className="text-base font-medium text-white">{item.feature}</p>
                          <p className="mt-1 text-sm font-light leading-relaxed text-white/65">{item.body}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </li>
          );
        })}
        {/* Where the last answer glides to: the end of the section. */}
        <li
          aria-hidden
          ref={(el) => {
            blocks.current[week.length] = el;
          }}
          className="border-t border-white/10"
        />
      </ol>
    </div>
  );
}
