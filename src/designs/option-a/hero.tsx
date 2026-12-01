import type { ReactNode } from "react";
import { ArrowRight, BadgeCheck, Check, Clock3, MessageSquareText, Play } from "lucide-react";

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

        <HeroShowcase className="lg:col-span-6" />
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
/* Right-hand visual: organic navy backdrop with floating UI callouts  */
/* ------------------------------------------------------------------ */

function HeroShowcase({ className }: { className?: string }) {
  return (
    <div aria-hidden="true" className={className}>
      <div className="relative mx-auto aspect-[1/1.02] w-full max-w-[33rem]">
        {/* Backdrop shapes */}
        <svg
          className="absolute right-[-6%] top-[-4%] h-[62%] w-[62%] text-accent"
          fill="currentColor"
          viewBox="0 0 200 200"
        >
          <path d="M146 22c28 14 44 46 40 80-4 33-25 66-58 78-34 12-79 3-101-26C5 125 9 84 28 54 47 23 89 4 118 9c10 2 20 7 28 13Z" />
        </svg>
        <svg
          className="absolute bottom-[2%] left-[4%] h-[86%] w-[88%] text-primary"
          fill="currentColor"
          viewBox="0 0 400 400"
        >
          <path d="M216 22c62 4 128 40 158 102 30 60 20 140-28 190-46 48-124 72-192 58C88 358 30 314 14 250-2 184 22 112 72 68c40-35 92-49 144-46Z" />
        </svg>
        <DotGrid className="absolute bottom-[-2%] right-[2%] h-24 w-32 text-slate-300" />
        <svg
          className="absolute left-[2%] top-[12%] h-14 w-14 text-brand-blue"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeWidth="3"
          viewBox="0 0 60 60"
        >
          <path d="M10 42c6-14 14-22 26-26M22 50c8-6 14-8 26-10M30 10c2 6 2 10 0 16" />
        </svg>

        {/* Lesson card */}
        <div className="absolute left-1/2 top-[22%] w-[74%] -translate-x-1/2 rounded-2xl bg-white p-5 shadow-[0_24px_60px_-20px_rgba(15,23,42,0.45)] sm:p-6">
          <div className="flex items-center justify-between gap-3">
            <span className="rounded-full bg-accent px-2.5 py-1 text-[0.7rem] font-semibold text-primary">
              Foundations for AI
            </span>
            <span className="text-[0.7rem] font-medium text-slate-400">Engineering practice</span>
          </div>
          <p
            className={cn(
              display,
              "mt-3 text-[1.05rem] font-bold leading-snug text-slate-900 sm:text-lg",
            )}
          >
            Write your first test suite
          </p>
          <pre className="mt-3 overflow-hidden rounded-lg bg-slate-50 px-3 py-2.5 font-mono text-[0.68rem] leading-5 text-slate-600 sm:text-xs sm:leading-5">
            <span className="text-primary">def</span> test_mean_handles_empty():{"\n"}
            {"    "}
            <span className="text-primary">assert</span> mean([]) == 0
          </pre>
          <div className="mt-4">
            <div className="flex justify-between text-[0.7rem] font-medium text-slate-500">
              <span>Lesson progress</span>
              <span className="text-slate-700">68%</span>
            </div>
            <div className="mt-1.5 h-1.5 rounded-full bg-slate-100">
              <div className="h-full w-[68%] rounded-full bg-primary" />
            </div>
          </div>
        </div>

        {/* Floating callouts */}
        <Callout className="left-[-2%] top-[3%] sm:left-[0%]">
          <span className="grid size-9 place-items-center rounded-full bg-emerald-50">
            <BadgeCheck className="size-5 text-verified" />
          </span>
          <span>
            <span className="block text-[0.8rem] font-semibold text-slate-900">
              pytest signed off
            </span>
            <span className="block text-[0.7rem] text-slate-500">Added to your transcript</span>
          </span>
        </Callout>

        <Callout className="bottom-[13%] right-[-2%] sm:right-[0%]">
          <span className="grid size-9 place-items-center rounded-full bg-accent">
            <MessageSquareText className="size-4 text-primary" />
          </span>
          <span className="max-w-[11rem]">
            <span className="block text-[0.8rem] font-semibold text-slate-900">
              Instructor feedback
            </span>
            <span className="block text-[0.7rem] leading-4 text-slate-500">
              “Good use of fixtures. Add an edge case for NaN.”
            </span>
          </span>
        </Callout>

        <Callout className="bottom-[2%] left-[10%] py-2 pl-2.5 pr-3.5">
          <Clock3 className="size-4 text-primary" />
          <span className="text-[0.75rem] font-semibold text-slate-800">4–6 hrs / week</span>
        </Callout>
      </div>
    </div>
  );
}

function Callout({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <div
      className={cn(
        "absolute flex items-center gap-3 rounded-2xl bg-white p-3 shadow-[0_14px_34px_-12px_rgba(15,23,42,0.35)] ring-1 ring-slate-900/5",
        className,
      )}
    >
      {children}
    </div>
  );
}

function DotGrid({ className }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 128 96">
      {Array.from({ length: 6 }, (_, row) =>
        Array.from({ length: 8 }, (_, col) => (
          <circle cx={8 + col * 16} cy={8 + row * 16} key={`${row}-${col}`} r="2" />
        )),
      )}
    </svg>
  );
}
