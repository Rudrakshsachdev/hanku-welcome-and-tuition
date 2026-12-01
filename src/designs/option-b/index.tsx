/**
 * Option B — Crisp, product-led / developer-first.
 * Self-contained: delete this folder and src/routes/design-2.tsx to remove it.
 */
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import {
  contact,
  courseTracks,
  faqs,
  hiringSteps,
  SAMPLE_TUITION_NOTE,
  sectionIds,
} from "@/designs/shared/content";
import { estimateTuition, useTuitionEstimate } from "@/designs/shared/use-tuition-estimate";
import { cn } from "@/lib/utils";

import { AssessmentsB } from "./assessments";
import { FooterB, frame, HeaderB, pad } from "./chrome";
import { CurriculumB } from "./curriculum";
import { HeroB } from "./hero";

export function OptionB() {
  return (
    <div className="min-h-screen [&_section[id]]:scroll-mt-28 bg-[#FBFBFC] font-sans text-slate-900 antialiased">
      <HeaderB />
      <main>
        <HeroB />
        <CurriculumB />
        <AssessmentsB />
        <HiringB />
        <PricingB />
        <AboutB />
      </main>
      <FooterB />
    </div>
  );
}

function SectionTop({ path, title, body }: { path: string; title: string; body: string }) {
  return (
    <div className={cn(pad, "py-14")}>
      <p className="font-mono text-xs text-primary">{path}</p>
      <h2 className="mt-3 max-w-2xl text-3xl font-semibold tracking-[-0.03em] text-slate-950 sm:text-4xl">
        {title}
      </h2>
      <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600">{body}</p>
    </div>
  );
}

/* ------------------------------------------------------------------ */

function HiringB() {
  return (
    <section className="border-b border-slate-200" id={sectionIds.hiring}>
      <div className={frame}>
        <div className="grid lg:grid-cols-12">
          <div className="lg:col-span-8">
            <SectionTop
              body="Candidates have completed Machine Learning 2+ coursework. You review graded work before you talk to anyone, and you hire them directly."
              path="/hiring-partners"
              title="Four steps from open role to offer."
            />
          </div>
          <div
            className={cn(
              pad,
              "flex flex-col justify-end gap-1 border-t border-slate-200 py-8 lg:col-span-4 lg:border-t-0 lg:border-l lg:py-14",
            )}
          >
            <p className="text-5xl font-semibold tracking-tight text-slate-950">$0</p>
            <p className="text-sm text-slate-600">Finder’s fee, on every hire.</p>
            <Link
              className="mt-5 inline-flex h-9 w-fit items-center gap-2 rounded-md bg-primary px-3.5 text-sm font-medium text-white hover:bg-primary/90"
              hash="request-candidates"
              to="/hiring-partners"
            >
              Request candidates <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          </div>
        </div>

        <ol className="grid border-t border-slate-200 sm:grid-cols-2 lg:grid-cols-4">
          {hiringSteps.map((step, i) => (
            <li
              className={cn(
                pad,
                "border-b border-slate-200 py-8 lg:border-b-0",
                i % 2 === 0 && "sm:border-r",
                i < 3 && "lg:border-r",
                i >= 2 && "sm:border-b-0",
              )}
              key={step.title}
            >
              <span className="grid size-7 place-items-center rounded-md border border-slate-200 bg-white font-mono text-xs text-slate-700">
                {i + 1}
              </span>
              <h3 className="mt-4 text-[0.95rem] font-semibold text-slate-950">{step.title}</h3>
              <p className="mt-1.5 text-sm leading-6 text-slate-600">{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

function PricingB() {
  const est = useTuitionEstimate();

  return (
    <section className="border-b border-slate-200" id={sectionIds.enroll}>
      <div className={frame}>
        <div className="grid items-end lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionTop
              body="Tuition is set per course. Toggle the currency and adjust the reference rate to see rupee estimates."
              path="/enroll"
              title="Enrollment and tuition"
            />
          </div>
          <div
            className={cn(
              pad,
              "flex flex-wrap items-center gap-3 pb-10 lg:col-span-5 lg:justify-end lg:pb-14",
            )}
          >
            <div
              aria-label="Currency"
              className="inline-flex rounded-lg border border-slate-200 bg-white p-0.5"
              role="radiogroup"
            >
              {(["USD", "INR"] as const).map((c) => (
                <button
                  aria-checked={est.currency === c}
                  className={cn(
                    "h-7 cursor-pointer rounded-md px-3 font-mono text-xs transition-colors",
                    est.currency === c
                      ? "bg-slate-900 text-white"
                      : "text-slate-600 hover:bg-slate-100",
                  )}
                  key={c}
                  onClick={() => est.setCurrency(c)}
                  role="radio"
                  type="button"
                >
                  {c}
                </button>
              ))}
            </div>
            <label className="flex items-center gap-2 font-mono text-xs text-slate-500">
              1 USD =
              <input
                aria-label="Rupees per US dollar"
                className="h-8 w-20 rounded-md border border-slate-200 bg-white px-2 text-right text-slate-900 outline-none focus:border-primary focus:ring-2 focus:ring-primary/15"
                inputMode="decimal"
                min="0.01"
                onChange={(e) => est.setRateInput(e.target.value)}
                step="0.01"
                type="number"
                value={est.rateInput}
              />
              INR
            </label>
          </div>
        </div>

        <div className="grid border-t border-slate-200 md:grid-cols-3">
          {courseTracks.map((track, i) => {
            const price = estimateTuition(track.id, est.rate);
            const featured = track.id === "foundations";
            return (
              <div
                className={cn(
                  pad,
                  "relative flex flex-col border-b border-slate-200 py-8 md:border-b-0",
                  i < 2 && "md:border-r",
                  featured && "bg-white",
                )}
                key={track.id}
              >
                {featured ? (
                  <span className="absolute inset-x-0 top-0 h-0.5 bg-primary" aria-hidden="true" />
                ) : null}
                <div className="flex items-center justify-between">
                  <p className="font-mono text-[0.7rem] text-slate-400">
                    {track.code} · {track.stage}
                  </p>
                  {featured ? (
                    <span className="rounded border border-primary/20 bg-primary/5 px-1.5 py-0.5 font-mono text-[0.6rem] uppercase tracking-wider text-primary">
                      Engineer path start
                    </span>
                  ) : null}
                </div>
                <h3 className="mt-2 text-lg font-semibold text-slate-950">{track.name}</h3>
                <p
                  className="mt-6 text-4xl font-semibold tracking-tight text-slate-950"
                  aria-live="polite"
                >
                  {est.currency === "USD" ? price.usdLabel : price.inrLabel}
                </p>
                <p className="mt-1 font-mono text-xs text-slate-500">
                  ≈ {est.currency === "USD" ? price.inrLabel : price.usdLabel} · sample
                </p>
                <ul className="mt-6 space-y-2 text-sm text-slate-600">
                  <li>{track.prerequisite}</li>
                  <li>4–6 hrs/week, self-paced</li>
                  <li>
                    {track.tools.length > 0
                      ? `${track.tools.length} tool sign-offs`
                      : "Concept and case-study assessments"}
                  </li>
                </ul>
                <Link
                  className={cn(
                    "mt-8 inline-flex h-9 items-center justify-center rounded-md px-3.5 text-sm font-medium transition-colors",
                    featured
                      ? "bg-primary text-white hover:bg-primary/90"
                      : "border border-slate-200 bg-white text-slate-900 hover:border-slate-300",
                  )}
                  search={{ track: track.id }}
                  to="/enroll"
                >
                  Apply
                </Link>
              </div>
            );
          })}
        </div>
        <p
          className={cn(
            pad,
            "border-t border-slate-200 py-3 font-mono text-[0.7rem] text-slate-500",
          )}
        >
          {SAMPLE_TUITION_NOTE}
        </p>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

function AboutB() {
  return (
    <section id={sectionIds.about}>
      <div className={cn(frame, "grid lg:grid-cols-12")}>
        <div className="border-b border-slate-200 lg:col-span-5 lg:border-r lg:border-b-0">
          <SectionTop
            body="Hanku combines self-paced study with expert instruction. Learners show what they know through coursework, assessments, and projects, and that record goes with them when they apply for jobs."
            path="/about"
            title="Built in Malvern, PA."
          />
          <dl className={cn(pad, "grid gap-4 pb-14 text-sm")}>
            <div>
              <dt className="font-mono text-[0.65rem] uppercase tracking-wider text-slate-400">
                Email
              </dt>
              <dd className="mt-0.5">
                <a className="text-slate-800 hover:text-primary" href={`mailto:${contact.email}`}>
                  {contact.email}
                </a>
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[0.65rem] uppercase tracking-wider text-slate-400">
                Phone
              </dt>
              <dd className="mt-0.5">
                <a className="text-slate-800 hover:text-primary" href={contact.phoneHref}>
                  {contact.phone}
                </a>
              </dd>
            </div>
          </dl>
        </div>
        <dl className="lg:col-span-7">
          {faqs.map((item, i) => (
            <div className={cn(pad, "border-slate-200 py-7", i > 0 && "border-t")} key={item.q}>
              <dt className="text-[0.95rem] font-semibold text-slate-950">{item.q}</dt>
              <dd className="mt-2 text-sm leading-6 text-slate-600">{item.a}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
