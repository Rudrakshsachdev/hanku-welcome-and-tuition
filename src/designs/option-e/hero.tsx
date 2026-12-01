import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BadgeCheck,
  Briefcase,
  Code2,
  GraduationCap,
  Info,
  type LucideIcon,
} from "lucide-react";

import { courseTracks, sectionIds } from "@/designs/shared/content";
import { cn } from "@/lib/utils";

import { container, display } from "./chrome";
import { stageColors } from "./theme";
import { findStartingPoint, startingPoints, type StartingPointId } from "./finder";

const icons: Record<StartingPointId, LucideIcon> = {
  new: Briefcase,
  basics: Code2,
  cs: GraduationCap,
};

export function HeroE({
  start,
  onStart,
  onSeeTuition,
}: {
  start: StartingPointId | null;
  onStart: (id: StartingPointId) => void;
  onSeeTuition: () => void;
}) {
  const point = findStartingPoint(start);
  const track = point ? courseTracks.find((t) => t.id === point.track) : null;

  return (
    <section className="bg-gradient-to-b from-brand-wash to-white pt-14 pb-20 sm:pt-20" id="top">
      <div className={cn(container, "text-center")}>
        <p className="text-sm font-semibold text-primary">
          Courses · verified transcripts · direct hiring
        </p>
        <h1
          className={cn(
            display,
            "mx-auto mt-4 max-w-4xl text-[2.5rem] font-extrabold leading-[1.08] tracking-[-0.035em] text-brand-ink sm:text-[3.5rem]",
          )}
        >
          From your first Python script to verified AI engineering roles.
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-[1.0625rem] leading-8 text-slate-600">
          Tell us where you’re starting. We’ll show you the track to begin with, the tools you’ll be
          signed off on, and when you become eligible for employer matching.
        </p>
      </div>

      {/* Track finder */}
      <div className={cn(container, "mt-12")}>
        <div className="mx-auto max-w-5xl overflow-hidden rounded-3xl border border-slate-200 bg-white text-left shadow-[0_30px_70px_-40px_rgba(34,31,71,0.35)]">
          <fieldset className="border-b border-slate-100 p-5 sm:p-7">
            <legend className="contents">
              <StepLabel n={1}>Where are you starting?</StepLabel>
            </legend>
            <div
              className="mt-4 grid gap-3 md:grid-cols-3"
              role="radiogroup"
              aria-label="Your background"
            >
              {startingPoints.map((s) => {
                const Icon = icons[s.id];
                const active = start === s.id;
                return (
                  <button
                    aria-checked={active}
                    className={cn(
                      "flex cursor-pointer gap-3 rounded-2xl border p-4 text-left transition-all",
                      active
                        ? "border-primary bg-accent/60 ring-1 ring-primary"
                        : "border-slate-200 hover:border-slate-300 hover:bg-slate-50",
                    )}
                    key={s.id}
                    onClick={() => onStart(s.id)}
                    role="radio"
                    type="button"
                  >
                    <span
                      className={cn(
                        "grid size-10 shrink-0 place-items-center rounded-xl",
                        active ? "bg-primary text-white" : "bg-slate-100 text-slate-600",
                      )}
                    >
                      <Icon aria-hidden="true" className="size-5" />
                    </span>
                    <span>
                      <span
                        className={cn(display, "block text-[0.95rem] font-bold text-brand-ink")}
                      >
                        {s.label}
                      </span>
                      <span className="mt-1 block text-[0.8rem] leading-5 text-slate-600">
                        {s.detail}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </fieldset>

          <div aria-live="polite" className="grid md:grid-cols-3">
            {point && track ? (
              <>
                <div className="border-b border-slate-100 p-5 sm:p-7 md:border-r md:border-b-0">
                  <StepLabel n={2}>Your recommended track</StepLabel>
                  <p
                    className={cn(
                      display,
                      "mt-3 text-2xl font-extrabold",
                      stageColors[track.id].text,
                    )}
                  >
                    {track.name}
                  </p>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{track.overview}</p>
                  <p className="mt-3 text-xs text-slate-500">{track.prerequisite} · 4–6 hrs/week</p>
                </div>
                <div className="border-b border-slate-100 p-5 sm:p-7 md:border-r md:border-b-0">
                  <StepLabel n={3}>
                    {track.tools.length > 0 ? "Tools you’ll master" : "What you’ll learn"}
                  </StepLabel>
                  <ul className="mt-3 flex flex-wrap gap-1.5">
                    {point.masters.map((m) => (
                      <li
                        className={cn(
                          "rounded-lg border border-slate-200 px-2 py-1 text-[0.78rem] text-brand-ink",
                          track.tools.length > 0 && "font-mono",
                        )}
                        key={m}
                      >
                        {m}
                      </li>
                    ))}
                  </ul>
                  {point.path.length > 1 ? (
                    <p className="mt-4 text-xs leading-5 text-slate-500">
                      Your path:{" "}
                      {point.path
                        .map((id) => courseTracks.find((t) => t.id === id)?.name)
                        .join(" → ")}
                    </p>
                  ) : null}
                </div>
                <div className="p-5 sm:p-7">
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Employer matching
                  </p>
                  <p
                    className={cn(
                      "mt-3 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-sm font-semibold",
                      point.matching.eligible
                        ? "bg-verified/10 text-verified"
                        : "bg-slate-100 text-slate-600",
                    )}
                  >
                    {point.matching.eligible ? (
                      <BadgeCheck aria-hidden="true" className="size-4" />
                    ) : (
                      <Info aria-hidden="true" className="size-4" />
                    )}
                    {point.matching.eligible ? "ML 2+ eligible path" : "Not a matching track"}
                  </p>
                  <p className="mt-3 text-sm leading-6 text-slate-600">{point.matching.note}</p>
                </div>
              </>
            ) : (
              <p className="p-7 text-center text-sm text-slate-500 md:col-span-3">
                Pick a starting point above to see your track, your tools, and when employers can
                match with you.
              </p>
            )}
          </div>

          {point && track ? (
            <div className="flex flex-col gap-3 border-t border-slate-100 bg-slate-50/70 p-5 sm:flex-row sm:items-center sm:justify-between sm:px-7">
              <a
                className="text-sm font-semibold text-primary hover:underline"
                href={`#${sectionIds.courses}`}
              >
                See your stage on the roadmap ↓
              </a>
              <div className="flex flex-wrap gap-2">
                <button
                  className="h-10 cursor-pointer rounded-full border border-slate-200 bg-white px-4 text-sm font-semibold text-brand-ink hover:border-slate-300"
                  onClick={onSeeTuition}
                  type="button"
                >
                  See tuition in USD / INR
                </button>
                <Link
                  className="inline-flex h-10 items-center gap-1.5 rounded-full bg-primary px-5 text-sm font-semibold text-white hover:bg-primary/90"
                  search={{ track: track.id }}
                  to="/enroll"
                >
                  Apply for {track.name} <ArrowRight aria-hidden="true" className="size-4" />
                </Link>
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}

function StepLabel({ n, children }: { n: number; children: ReactNode }) {
  return (
    <span className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-wider text-slate-500">
      <span
        className={cn(
          display,
          "grid size-6 place-items-center rounded-full bg-brand-ink text-[0.7rem] text-white",
        )}
      >
        {n}
      </span>
      {children}
    </span>
  );
}
