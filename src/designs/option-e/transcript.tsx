import { Link } from "@tanstack/react-router";
import { ArrowRight, BadgeCheck, CircleHelp } from "lucide-react";

import { partnerValueProps, sectionIds } from "@/designs/shared/content";
import { cn } from "@/lib/utils";

import { container, display } from "./chrome";

const comparison = [
  ["“Proficient in Python”", "Python · graded problem sets · 96%"],
  ["“Familiar with machine learning”", "PyTorch · model build + evaluation · 91%"],
  ["“Experience with Git”", "Git · instructor-reviewed pull request"],
  ["“Writes clean, tested code”", "pytest · 24 / 24 hidden tests passed"],
] as const;

const steps = [
  {
    title: "Do the coursework",
    body: "Every assignment is real code or a real analysis, graded by instructors.",
  },
  {
    title: "Get signed off",
    body: "Pass assessments and each tool (pytest, Git, Linux, PyTorch) is signed off.",
  },
  {
    title: "Reach ML 2+",
    body: "Complete Machine Learning 2+ coursework and you become eligible for introductions to hiring partners.",
  },
  {
    title: "Get contacted directly",
    body: "Employers review your work and reach out to you. No recruiter in between.",
  },
];

export function TranscriptE() {
  return (
    <section className="bg-brand-wash py-20 sm:py-24" id={sectionIds.learners}>
      <div className={container}>
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-primary">For job seekers</p>
          <h2
            className={cn(
              display,
              "mt-3 text-[2.1rem] font-extrabold leading-tight tracking-[-0.03em] text-brand-ink sm:text-[2.6rem]",
            )}
          >
            How your verified transcript gets you hired
          </h2>
          <p className="mt-4 text-[1.0625rem] leading-8 text-slate-600">
            A résumé asks employers to trust you. A Hanku transcript shows them the graded work, so
            there’s less guesswork on both sides.
          </p>
        </div>

        <div className="mt-12 overflow-hidden rounded-3xl border border-slate-200 bg-white">
          <div className="grid grid-cols-2 border-b border-slate-200 text-sm font-semibold">
            <p className="flex items-center gap-2 px-5 py-4 text-slate-500 sm:px-7">
              <CircleHelp aria-hidden="true" className="size-4" /> A résumé says
            </p>
            <p className="flex items-center gap-2 border-l border-slate-200 bg-verified/5 px-5 py-4 text-verified sm:px-7">
              <BadgeCheck aria-hidden="true" className="size-4" /> Your transcript shows
            </p>
          </div>
          <dl className="divide-y divide-slate-100">
            {comparison.map(([claim, proof]) => (
              <div className="grid grid-cols-2" key={claim}>
                <dt className="px-5 py-4 text-sm text-slate-500 italic sm:px-7">{claim}</dt>
                <dd className="border-l border-slate-200 px-5 py-4 font-mono text-[0.8rem] text-brand-ink sm:px-7">
                  {proof}
                </dd>
              </div>
            ))}
          </dl>
          <p className="border-t border-slate-100 px-5 py-3 text-xs text-slate-500 sm:px-7">
            Sample transcript entries, not a real learner.
          </p>
        </div>

        <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => (
            <li className="rounded-2xl bg-white p-5 ring-1 ring-slate-200" key={step.title}>
              <span className={cn(display, "text-sm font-extrabold text-primary")}>
                Step {i + 1}
              </span>
              <h3 className={cn(display, "mt-2 text-lg font-bold text-brand-ink")}>{step.title}</h3>
              <p className="mt-1.5 text-sm leading-6 text-slate-600">{step.body}</p>
            </li>
          ))}
        </ol>

        <p className="mt-8 flex flex-wrap items-center gap-3 rounded-2xl border border-verified/25 bg-white px-5 py-4 text-sm text-brand-ink">
          <BadgeCheck aria-hidden="true" className="size-5 shrink-0 text-verified" />
          <span>
            <span className="font-semibold">Zero placement fees.</span> Employers hire you directly,
            and Hanku charges them no finder’s fee, so nothing stands between you and an offer.
          </span>
        </p>
      </div>
    </section>
  );
}

export function PartnersE() {
  return (
    <section className="py-16 sm:py-20" id={sectionIds.hiring}>
      <div className={cn(container, "grid gap-10 lg:grid-cols-12 lg:items-center")}>
        <div className="lg:col-span-5">
          <p className="text-sm font-semibold text-primary">For hiring partners</p>
          <h2
            className={cn(
              display,
              "mt-3 text-[1.9rem] font-extrabold leading-tight text-brand-ink",
            )}
          >
            Hire from verified work, with zero finder’s fees.
          </h2>
          <Link
            className="mt-6 inline-flex h-11 items-center gap-2 rounded-full bg-brand-ink px-5 text-sm font-semibold text-white transition-colors hover:bg-primary"
            hash="request-candidates"
            to="/hiring-partners"
          >
            Request candidates <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </div>
        <ul className="grid gap-3 sm:grid-cols-3 lg:col-span-7">
          {partnerValueProps.map((prop) => (
            <li className="rounded-2xl border border-slate-200 p-5" key={prop.title}>
              <p className={cn(display, "font-bold text-brand-ink")}>{prop.title}</p>
              <p className="mt-1.5 text-sm leading-6 text-slate-600">{prop.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
