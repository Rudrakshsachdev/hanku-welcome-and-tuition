import type { ReactNode } from "react";
import { ArrowRight, Check, Play } from "lucide-react";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { courseTracks, sectionIds } from "@/designs/shared/content";
import { cn } from "@/lib/utils";

import { display } from "./chrome";

const highlights = [
  "No coding experience needed to start",
  "4–6 hours a week, at your own pace",
  "A verified transcript employers can inspect",
];

export function HeroA() {
  return (
    <section className="relative overflow-hidden bg-white" id="top">
      <div className="mx-auto grid w-[min(100%-2rem,76rem)] items-center gap-14 py-14 sm:py-20 lg:grid-cols-12 lg:gap-6 lg:py-24">
        <div className="lg:col-span-6">
          <span className="inline-flex items-center gap-2 rounded-full bg-accent px-3 py-1 text-xs font-semibold text-primary">
            <span className="size-1.5 rounded-full bg-primary" />
            Now enrolling · self-paced with expert instruction
          </span>

          <h1
            className={cn(
              display,
              "mt-6 text-[2.6rem] font-extrabold leading-[1.08] tracking-[-0.035em] text-slate-900 sm:text-[3.4rem] xl:text-[3.75rem]",
            )}
          >
            Learn AI the hands-on way, and <HandUnderline>prove it.</HandUnderline>
          </h1>

          <p className="mt-6 max-w-[33rem] text-[1.0625rem] leading-8 text-slate-600">
            Three structured courses take you from your first line of Python to training models in
            PyTorch. Every assignment you pass lands on a transcript that hiring teams can actually
            read.
          </p>

          <ul className="mt-7 grid gap-3">
            {highlights.map((item) => (
              <li className="flex items-center gap-3 text-[0.9375rem] text-slate-700" key={item}>
                <span className="grid size-5 shrink-0 place-items-center rounded-full bg-verified">
                  <Check aria-hidden="true" className="size-3 text-white" strokeWidth={3.5} />
                </span>
                {item}
              </li>
            ))}
          </ul>

          <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
            <a
              className="inline-flex h-12 items-center gap-2 rounded-full bg-primary px-7 text-[0.95rem] font-semibold text-white shadow-[0_8px_20px_-8px_rgba(72,80,184,0.6)] transition-colors hover:bg-primary/90"
              href={`#${sectionIds.courses}`}
            >
              Explore Courses
            </a>
            <IntroDialog />
          </div>

          <a
            className="mt-10 inline-flex items-center gap-1.5 text-sm text-slate-500 transition-colors hover:text-primary"
            href={`#${sectionIds.hiring}`}
          >
            Hiring? Meet ML 2+ candidates with zero finder’s fees
            <ArrowRight aria-hidden="true" className="size-3.5" />
          </a>
        </div>

        <LessonView className="lg:col-span-6" />
      </div>
    </section>
  );
}

/** Pencil-style underline drawn under one word of the headline. */
function HandUnderline({ children }: { children: ReactNode }) {
  return (
    <span className="relative inline-block whitespace-nowrap">
      <span className="relative z-10">{children}</span>
      <svg
        aria-hidden="true"
        className="absolute -bottom-[0.14em] left-[-2%] h-[0.32em] w-[104%]"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 220 22"
      >
        {/* Same blue -> purple run as the logo's gradient. */}
        <defs>
          <linearGradient id="hanku-underline" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" stopColor="var(--brand-blue)" />
            <stop offset="1" stopColor="var(--brand-purple)" />
          </linearGradient>
        </defs>
        <path
          d="M3 14.5C38 8 92 5.5 148 7.5c25 .9 47 2.6 68 5"
          stroke="url(#hanku-underline)"
          strokeLinecap="round"
          strokeWidth="5"
        />
        <path
          d="M28 18.5c44-4.6 101-6 168-2.4"
          opacity="0.55"
          stroke="url(#hanku-underline)"
          strokeLinecap="round"
          strokeWidth="3"
        />
      </svg>
    </span>
  );
}

function IntroDialog() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <button
          className="group inline-flex cursor-pointer items-center gap-3 rounded-full text-[0.95rem] font-semibold text-slate-800 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
          type="button"
        >
          <span className="grid size-12 place-items-center rounded-full border border-slate-200 bg-white shadow-sm transition-colors group-hover:border-primary/40">
            <Play aria-hidden="true" className="ml-0.5 size-4 fill-primary text-primary" />
          </span>
          Watch intro
        </button>
      </DialogTrigger>
      <DialogContent className="max-w-xl">
        <DialogHeader>
          <DialogTitle className={cn(display, "text-2xl font-bold")}>Hanku in a minute</DialogTitle>
          <DialogDescription>
            Three courses, one verified transcript, and direct introductions to employers.
          </DialogDescription>
        </DialogHeader>
        <ol className="grid gap-3">
          {courseTracks.map((track, index) => (
            <li className="flex gap-4 rounded-xl bg-slate-50 p-4" key={track.id}>
              <span
                className={cn(
                  display,
                  "grid size-8 shrink-0 place-items-center rounded-full bg-white text-sm font-bold text-primary ring-1 ring-slate-200",
                )}
              >
                {index + 1}
              </span>
              <span>
                <span className="block text-sm font-semibold text-slate-900">{track.name}</span>
                <span className="mt-0.5 block text-sm leading-6 text-slate-600">
                  {track.audience}
                </span>
              </span>
            </li>
          ))}
        </ol>
        <p className="text-xs text-slate-500">
          Intro video placeholder: swap this panel for the recorded walkthrough when it’s ready.
        </p>
      </DialogContent>
    </Dialog>
  );
}

/* ------------------------------------------------------------------ */
/* Right-hand visual: one Hanku Classroom lesson view, nothing floating */
/* ------------------------------------------------------------------ */

function LessonView({ className }: { className?: string }) {
  return (
    <figure className={className}>
      <figcaption className="sr-only">Example lesson in the Hanku Classroom</figcaption>
      <div className="mx-auto w-full max-w-[34rem] overflow-hidden rounded-xl border border-[#E2E8F0] bg-white shadow-sm">
        {/* Top bar */}
        <div className="flex items-center justify-between gap-3 border-b border-[#E2E8F0] px-4 py-3 sm:px-5">
          <p className="min-w-0 truncate text-[0.78rem] text-slate-500">
            Foundations for AI
            <span aria-hidden="true" className="mx-1.5 text-slate-300">
              /
            </span>
            <span className="font-medium text-slate-700">
              Module 04: Testing &amp; Code Quality
            </span>
          </p>
          <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[0.7rem] font-medium text-emerald-700 ring-1 ring-emerald-600/15">
            <Check aria-hidden="true" className="size-3" strokeWidth={3} />
            Signed off
          </span>
        </div>

        {/* Lesson */}
        <div className="px-5 py-6 sm:px-7 sm:py-7">
          <p
            className={cn(
              display,
              "text-xl font-bold tracking-[-0.01em] text-slate-900 sm:text-[1.4rem]",
            )}
          >
            Write your first test suite
          </p>
          <p className="mt-2 text-[0.9rem] leading-6 text-slate-600">
            Before you trust a function, prove it. Start with the case people forget: empty input.
          </p>

          <pre className="mt-5 overflow-x-auto rounded-lg border border-[#E2E8F0] bg-slate-50 px-4 py-3.5 font-mono text-[0.8rem] leading-6 text-slate-700">
            <code>
              <span className="text-primary">def</span> test_mean_handles_empty():{"\n"}
              {"    "}
              <span className="text-primary">assert</span> mean([]) == 0
            </code>
          </pre>

          {/* Instructor note, inline */}
          <div className="mt-6 flex gap-3 border-t border-[#E2E8F0] pt-5">
            <span
              aria-hidden="true"
              className="grid size-8 shrink-0 place-items-center rounded-full bg-accent text-[0.7rem] font-semibold text-primary"
            >
              IR
            </span>
            <p className="text-[0.85rem] leading-6 text-slate-600">
              <span className="font-medium text-slate-900">Instructor review:</span> “Good use of
              fixtures. Add an edge case for NaN.”
            </p>
          </div>
        </div>

        {/* Footer bar */}
        <div className="flex items-center justify-between gap-4 border-t border-[#E2E8F0] bg-slate-50/70 px-4 py-2.5 text-[0.75rem] text-slate-500 sm:px-5">
          <span>
            Pace: <span className="text-slate-700">4–6 hrs / week</span>
          </span>
          <span className="flex items-center gap-2">
            Progress: <span className="tabular-nums text-slate-700">68%</span>
            <span aria-hidden="true" className="h-1 w-14 overflow-hidden rounded-full bg-slate-200">
              <span className="block h-full w-[68%] rounded-full bg-primary" />
            </span>
          </span>
        </div>
      </div>
    </figure>
  );
}
