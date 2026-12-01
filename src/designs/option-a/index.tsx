/**
 * Option A — Approachable, student-first EdTech.
 * Self-contained: delete this folder and src/routes/design-1.tsx to remove it.
 */
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BrainCircuit,
  Check,
  Code2,
  Eye,
  Lightbulb,
  Receipt,
  Users,
  type LucideIcon,
} from "lucide-react";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  contact,
  courseTracks,
  faqs,
  partnerValueProps,
  SAMPLE_TUITION_NOTE,
  sectionIds,
  type TrackId,
} from "@/designs/shared/content";
import { useTuitionEstimate } from "@/designs/shared/use-tuition-estimate";
import { cn } from "@/lib/utils";

import { display, FooterA, HeaderA } from "./chrome";
import { HeroA } from "./hero";

const container = "mx-auto w-[min(100%-2rem,76rem)]";

const trackMeta: Record<TrackId, { icon: LucideIcon; level: string; startIf: string }> = {
  intro: {
    icon: Lightbulb,
    level: "Level 1 · Start here",
    startIf: "you lead or work alongside AI and want to understand how it really works.",
  },
  foundations: {
    icon: Code2,
    level: "Level 2 · Build the base",
    startIf: "you want an engineering career in AI and haven’t written code yet.",
  },
  applied: {
    icon: BrainCircuit,
    level: "Level 3 · Go applied",
    startIf: "you already program and want to build and evaluate real ML systems.",
  },
};

export function OptionA() {
  return (
    <div className="min-h-screen [&_section[id]]:scroll-mt-28 bg-white font-sans text-slate-900">
      <HeaderA />
      <main>
        <HeroA />
        <CoursesA />
        <JourneyA />
        <PartnersA />
        <EnrollA />
        <AboutA />
      </main>
      <FooterA />
    </div>
  );
}

function SectionIntro({
  eyebrow,
  title,
  body,
  center,
}: {
  eyebrow: string;
  title: string;
  body?: string;
  center?: boolean;
}) {
  return (
    <div className={cn("max-w-2xl", center && "mx-auto text-center")}>
      <p className="text-sm font-semibold text-primary">{eyebrow}</p>
      <h2
        className={cn(
          display,
          "mt-2 text-3xl font-extrabold leading-tight tracking-[-0.03em] text-slate-900 sm:text-[2.5rem]",
        )}
      >
        {title}
      </h2>
      {body ? <p className="mt-4 text-[1.0625rem] leading-8 text-slate-600">{body}</p> : null}
    </div>
  );
}

/* ------------------------------------------------------------------ */

function CoursesA() {
  return (
    <section className="bg-brand-wash py-20 sm:py-24" id={sectionIds.courses}>
      <div className={container}>
        <SectionIntro
          body="Three structured courses, one clear path. Begin with no coding experience, or start at Applied Machine Learning if you already program."
          center
          eyebrow="Courses"
          title="Pick your starting point"
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {courseTracks.map((track) => {
            const meta = trackMeta[track.id];
            const Icon = meta.icon;
            return (
              <article
                className="group flex flex-col rounded-3xl border border-slate-200/80 bg-white p-7 transition-shadow hover:shadow-[0_20px_50px_-24px_rgba(72,80,184,0.35)]"
                key={track.id}
              >
                <div className="flex items-center justify-between">
                  <span className="grid size-12 place-items-center rounded-2xl bg-accent text-primary">
                    <Icon aria-hidden="true" className="size-6" />
                  </span>
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
                    {meta.level}
                  </span>
                </div>

                <h3 className={cn(display, "mt-6 text-[1.4rem] font-bold text-slate-900")}>
                  {track.name}
                </h3>
                <p className="mt-2 text-[0.9375rem] leading-7 text-slate-600">{track.overview}</p>

                <p className="mt-5 rounded-2xl bg-accent/60 px-4 py-3 text-sm leading-6 text-brand-ink">
                  <span className="font-semibold">Start here if</span> {meta.startIf}
                </p>

                <ul className="mt-6 grid gap-2.5">
                  {track.topics.map((topic) => (
                    <li className="flex gap-2.5 text-sm leading-6 text-slate-700" key={topic}>
                      <Check
                        aria-hidden="true"
                        className="mt-1 size-4 shrink-0 text-verified"
                        strokeWidth={2.5}
                      />
                      {topic}
                    </li>
                  ))}
                </ul>

                {track.tools.length > 0 ? (
                  <div className="mt-6 flex flex-wrap gap-1.5">
                    {track.tools.map((tool) => (
                      <span
                        className="rounded-lg border border-slate-200 px-2 py-1 font-mono text-[0.7rem] text-slate-600"
                        key={tool}
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                ) : null}

                <div className="mt-auto pt-7" />
                <div className="flex items-center justify-between gap-4 border-t border-slate-100 pt-5">
                  <span className="text-xs text-slate-500">{track.prerequisite}</span>
                  <Link
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary"
                    search={{ track: track.id }}
                    to="/enroll"
                  >
                    Apply
                    <ArrowRight
                      aria-hidden="true"
                      className="size-4 transition-transform group-hover:translate-x-0.5"
                    />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

const journey = [
  {
    title: "Choose a course",
    body: "Start at Intro or Foundations with no coding, or jump straight into Applied ML.",
  },
  {
    title: "Learn at your pace",
    body: "4–6 hours a week, with expert instructors reviewing what you submit.",
  },
  {
    title: "Get signed off",
    body: "Pass assessments and earn tool sign-offs for pytest, Git, Linux, and PyTorch.",
  },
  {
    title: "Get introduced",
    body: "Finish ML 2+ coursework and hiring partners can review your transcript and reach out.",
  },
];

function JourneyA() {
  return (
    <section className="py-20 sm:py-24" id={sectionIds.learners}>
      <div className={container}>
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <SectionIntro
              body="Your progress is recorded as you go, so the work you do in class is the same work an employer sees."
              eyebrow="For job seekers"
              title="From first lesson to first offer"
            />
          </div>
          <div className="lg:col-span-5 lg:justify-self-end">
            <a
              className="inline-flex h-11 items-center gap-2 rounded-full border border-slate-200 px-5 text-sm font-semibold text-slate-800 transition-colors hover:border-primary/40 hover:text-primary"
              href={`#${sectionIds.enroll}`}
            >
              See tuition in USD or INR
              <ArrowRight aria-hidden="true" className="size-4" />
            </a>
          </div>
        </div>

        <ol className="relative mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          <svg
            aria-hidden="true"
            className="absolute left-[12%] right-[12%] top-6 hidden h-2 w-[76%] text-slate-300 lg:block"
            preserveAspectRatio="none"
            viewBox="0 0 100 2"
          >
            <line
              stroke="currentColor"
              strokeDasharray="1.2 1.4"
              strokeWidth="2"
              vectorEffect="non-scaling-stroke"
              x1="0"
              x2="100"
              y1="1"
              y2="1"
            />
          </svg>
          {journey.map((step, index) => (
            <li className="relative lg:text-center" key={step.title}>
              <span
                className={cn(
                  display,
                  "relative grid size-12 place-items-center rounded-full text-lg font-bold lg:mx-auto",
                  index === journey.length - 1
                    ? "bg-verified text-white"
                    : "bg-white text-primary ring-2 ring-primary/15",
                )}
              >
                {index + 1}
              </span>
              <h3 className={cn(display, "mt-5 text-lg font-bold text-slate-900")}>{step.title}</h3>
              <p className="mt-2 text-[0.9375rem] leading-7 text-slate-600 lg:mx-auto lg:max-w-[15rem]">
                {step.body}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

const partnerIcons: LucideIcon[] = [Receipt, Eye, Users];

function PartnersA() {
  return (
    <section className="pb-20 sm:pb-24" id={sectionIds.hiring}>
      <div className={container}>
        <div className="relative overflow-hidden rounded-[2rem] bg-primary px-6 py-12 text-white sm:px-12 sm:py-16">
          <svg
            aria-hidden="true"
            className="absolute -right-24 -top-24 size-[26rem] text-white/[0.05]"
            fill="currentColor"
            viewBox="0 0 200 200"
          >
            <path d="M146 22c28 14 44 46 40 80-4 33-25 66-58 78-34 12-79 3-101-26C5 125 9 84 28 54 47 23 89 4 118 9c10 2 20 7 28 13Z" />
          </svg>

          <div className="relative grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="text-sm font-semibold text-white/75">For hiring partners</p>
              <h2
                className={cn(
                  display,
                  "mt-2 text-3xl font-extrabold leading-tight tracking-[-0.03em] sm:text-[2.5rem]",
                )}
              >
                Hire from verified work. Pay zero finder’s fees.
              </h2>
              <p className="mt-4 max-w-lg text-[1.0625rem] leading-8 text-white/85">
                Review candidates who have completed Machine Learning 2+ coursework. Look at graded
                modules and test results first, then make an offer directly.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  className="inline-flex h-12 items-center gap-2 rounded-full bg-white px-6 text-[0.95rem] font-semibold text-primary transition-colors hover:bg-accent"
                  hash="request-candidates"
                  to="/hiring-partners"
                >
                  Request candidates
                  <ArrowRight aria-hidden="true" className="size-4" />
                </Link>
                <span className="text-sm text-white/75">
                  Questions?{" "}
                  <a className="underline underline-offset-4" href={`mailto:${contact.email}`}>
                    {contact.email}
                  </a>
                </span>
              </div>
            </div>

            <ul className="grid gap-3 lg:col-span-5 lg:col-start-8">
              {partnerValueProps.map((prop, index) => {
                const Icon = partnerIcons[index] ?? Receipt;
                return (
                  <li
                    className="flex gap-4 rounded-2xl bg-white/[0.07] p-5 ring-1 ring-white/10"
                    key={prop.title}
                  >
                    <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-white/10">
                      <Icon aria-hidden="true" className="size-5 text-white" />
                    </span>
                    <span>
                      <span className="block font-semibold">{prop.title}</span>
                      <span className="mt-1 block text-sm leading-6 text-white/80">
                        {prop.body}
                      </span>
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

function EnrollA() {
  const est = useTuitionEstimate("foundations");
  const selected = courseTracks.find((t) => t.id === est.trackId);

  return (
    <section
      className="border-t border-slate-100 bg-brand-wash py-20 sm:py-24"
      id={sectionIds.enroll}
    >
      <div className={cn(container, "grid gap-12 lg:grid-cols-12 lg:items-center")}>
        <div className="lg:col-span-5">
          <SectionIntro
            body="Apply in a few minutes. We’ll follow up about the next available start date and confirm tuition for your course."
            eyebrow="Enrollment"
            title="See what it costs, in your currency"
          />
          <ul className="mt-8 grid gap-4">
            {[
              ["Weekly time", "4–6 hours, self-paced with instruction"],
              ["What you get", "Graded coursework and tool sign-offs on your transcript"],
              ["Currencies", "US dollars ($) or Indian rupees (₹)"],
            ].map(([label, value]) => (
              <li className="flex gap-3" key={label}>
                <Check
                  aria-hidden="true"
                  className="mt-1 size-4 shrink-0 text-verified"
                  strokeWidth={2.5}
                />
                <span className="text-[0.9375rem] text-slate-700">
                  <span className="font-semibold text-slate-900">{label}:</span> {value}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-3xl bg-white p-6 shadow-[0_24px_60px_-30px_rgba(15,23,42,0.35)] ring-1 ring-slate-900/5 sm:p-8 lg:col-span-6 lg:col-start-7">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className={cn(display, "text-xl font-bold")}>Tuition estimator</h3>
            <div
              aria-label="Currency"
              className="inline-flex rounded-full bg-slate-100 p-1"
              role="radiogroup"
            >
              {(["USD", "INR"] as const).map((c) => (
                <button
                  aria-checked={est.currency === c}
                  className={cn(
                    "h-8 cursor-pointer rounded-full px-4 text-xs font-semibold transition-colors",
                    est.currency === c
                      ? "bg-white text-primary shadow-sm"
                      : "text-slate-500 hover:text-slate-800",
                  )}
                  key={c}
                  onClick={() => est.setCurrency(c)}
                  role="radio"
                  type="button"
                >
                  {c === "USD" ? "USD $" : "INR ₹"}
                </button>
              ))}
            </div>
          </div>

          <fieldset className="mt-6">
            <legend className="text-sm font-medium text-slate-600">Choose a course</legend>
            <div className="mt-3 grid gap-2 sm:grid-cols-3">
              {courseTracks.map((track) => (
                <button
                  aria-pressed={est.trackId === track.id}
                  className={cn(
                    "cursor-pointer rounded-2xl border px-4 py-3 text-left text-sm font-semibold transition-colors",
                    est.trackId === track.id
                      ? "border-primary bg-accent text-primary"
                      : "border-slate-200 text-slate-700 hover:border-slate-300",
                  )}
                  key={track.id}
                  onClick={() => est.setTrackId(track.id)}
                  type="button"
                >
                  {track.name}
                </button>
              ))}
            </div>
          </fieldset>

          <div className="mt-6 rounded-2xl bg-slate-50 p-5">
            <p className="text-sm text-slate-500">Estimated tuition · {selected?.name}</p>
            <p
              aria-live="polite"
              className={cn(display, "mt-1 text-4xl font-extrabold tracking-tight text-slate-900")}
            >
              {est.display}
            </p>
            <p className="mt-1 text-sm text-slate-500">≈ {est.alternate}</p>
          </div>

          <label className="mt-5 flex flex-wrap items-center justify-between gap-3 text-sm text-slate-600">
            <span>Exchange rate (₹ per $1)</span>
            <input
              className="h-10 w-28 rounded-xl border border-slate-200 px-3 text-right font-mono text-sm text-slate-900 outline-none focus:border-primary focus:ring-2 focus:ring-primary/15"
              inputMode="decimal"
              min="0.01"
              onChange={(e) => est.setRateInput(e.target.value)}
              step="0.01"
              type="number"
              value={est.rateInput}
            />
          </label>

          <p className="mt-5 text-xs leading-5 text-slate-500">{SAMPLE_TUITION_NOTE}</p>

          <Link
            className="mt-6 flex h-12 items-center justify-center gap-2 rounded-full bg-primary text-[0.95rem] font-semibold text-white transition-colors hover:bg-primary/90"
            search={{ track: est.trackId }}
            to="/enroll"
          >
            Start my application
            <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

function AboutA() {
  return (
    <section className="py-20 sm:py-24" id={sectionIds.about}>
      <div className={cn(container, "grid gap-12 lg:grid-cols-12")}>
        <div className="lg:col-span-5">
          <SectionIntro eyebrow="About Hanku" title="Credit for the work you actually did" />
          <div className="mt-5 space-y-4 text-[1.0625rem] leading-8 text-slate-600">
            <p>
              Hanku combines self-paced study with expert instruction. Learners show what they know
              through coursework, assessments, and projects, and that record goes with them when
              they apply for jobs.
            </p>
            <p>Based in Malvern, Pennsylvania.</p>
          </div>
        </div>
        <div className="lg:col-span-6 lg:col-start-7">
          <h3 className={cn(display, "text-xl font-bold")}>Questions learners ask</h3>
          <Accordion className="mt-4 grid gap-3" collapsible type="single">
            {faqs.map((item) => (
              <AccordionItem
                className="rounded-2xl border border-slate-200 px-5 last:border-b"
                key={item.q}
                value={item.q}
              >
                <AccordionTrigger className="py-4 text-left text-[0.9375rem] font-semibold hover:no-underline">
                  {item.q}
                </AccordionTrigger>
                <AccordionContent className="leading-7 text-slate-600">{item.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
