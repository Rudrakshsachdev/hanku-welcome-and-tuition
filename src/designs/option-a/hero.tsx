import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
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

        <StartList className="lg:col-span-6" />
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
/* Right-hand side: the three real courses as the visual               */
/* ------------------------------------------------------------------ */

const startFor: Record<string, string> = {
  intro: "For leaders and non-technical roles",
  foundations: "For beginners starting to code",
  applied: "For people who already program",
};

function StartList({ className }: { className?: string }) {
  return (
    <div className={className}>
      <div className="mx-auto w-full max-w-[32rem] lg:ml-auto">
        <p className={cn(display, "text-lg font-bold text-slate-900")}>
          Where would you like to start?
        </p>
        <p className="mt-1 text-sm text-slate-500">
          Three courses. Begin with the one that fits you today.
        </p>
        <ol className="mt-6 divide-y divide-slate-200 border-y border-slate-200">
          {courseTracks.map((track) => (
            <li key={track.id}>
              <Link
                className="group -mx-3 flex items-center gap-5 rounded-lg px-3 py-5 transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-primary"
                search={{ track: track.id }}
                to="/enroll"
              >
                <span className={cn(display, "w-6 text-sm font-bold tabular-nums text-primary")}>
                  {track.code}
                </span>
                <span className="min-w-0 flex-1">
                  <span className={cn(display, "block text-lg font-bold text-slate-900")}>
                    {track.name}
                  </span>
                  <span className="mt-0.5 block text-sm text-slate-500">
                    {startFor[track.id]} · {track.prerequisite}
                  </span>
                </span>
                <ArrowRight
                  aria-hidden="true"
                  className="size-5 shrink-0 text-slate-300 transition-all group-hover:translate-x-0.5 group-hover:text-primary"
                />
              </Link>
            </li>
          ))}
        </ol>
        <p className="mt-4 text-sm text-slate-500">
          Not sure yet?{" "}
          <a
            className="font-semibold text-primary underline-offset-4 hover:underline"
            href={`#${sectionIds.courses}`}
          >
            Compare the courses
          </a>
        </p>
      </div>
    </div>
  );
}
