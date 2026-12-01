/**
 * Option C — Clean institutional & executive refresh (closest to the current hanku.com).
 * Self-contained: delete this folder and src/routes/design-3.tsx to remove it.
 */
import { Link } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";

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
  hiringSteps,
  learnerValueProps,
  sectionIds,
} from "@/designs/shared/content";
import { cn } from "@/lib/utils";

import { container, FooterC, HeaderC, serif } from "./chrome";
import { TuitionC } from "./tuition";

const label = "text-[0.7rem] font-semibold uppercase tracking-[0.12em] text-slate-500";
const h2 = cn(serif, "text-[2.1rem] font-semibold leading-tight text-brand-ink");

export function OptionC() {
  return (
    <div className="min-h-screen [&_section[id]]:scroll-mt-28 bg-brand-wash font-sans text-slate-900">
      <HeaderC />
      <main>
        <HeroC />
        <SyllabusC />
        <LearnersC />
        <TuitionC />
        <HiringLedgerC />
        <AboutC />
      </main>
      <FooterC />
    </div>
  );
}

/* ------------------------------------------------------------------ */

const glance = [
  ["Courses", "Three, taken in sequence or entered at your level"],
  ["Weekly time", "4–6 hours, self-paced with expert instruction"],
  ["Credential", "Verified transcript of graded work and tool sign-offs"],
  ["Hiring", "Direct employer introductions, zero finder’s fees"],
  ["Office", "Malvern, Pennsylvania"],
] as const;

function HeroC() {
  return (
    <section className="border-b border-slate-200" id="top">
      <div className={cn(container, "grid gap-12 py-16 md:py-20 lg:grid-cols-12 lg:gap-10")}>
        <div className="lg:col-span-7">
          <p className={label}>AI · Machine learning · Computer vision · Robotics</p>
          <h1
            className={cn(
              serif,
              "mt-5 text-[2.5rem] font-semibold leading-[1.1] tracking-[-0.015em] text-brand-ink sm:text-[3.25rem]",
            )}
          >
            Applied AI education with a record employers can verify.
          </h1>
          <p className="mt-6 max-w-xl text-[1.0625rem] leading-8 text-slate-600">
            Hanku offers three structured courses, from AI literacy to applied machine learning.
            Learners are assessed on real coursework, and the results form a transcript that hiring
            partners review directly.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a
              className="inline-flex h-11 items-center gap-2 rounded-[3px] bg-primary px-6 text-[0.9rem] font-semibold text-white hover:bg-primary/90"
              href={`#${sectionIds.courses}`}
            >
              Explore Courses
            </a>
            <a
              className="inline-flex h-11 items-center rounded-[3px] border border-slate-300 bg-white px-6 text-[0.9rem] font-semibold text-slate-800 hover:border-slate-400"
              href={`#${sectionIds.hiring}`}
            >
              For Hiring Partners
            </a>
          </div>
        </div>

        <aside
          aria-labelledby="glance-heading"
          className="self-start border border-slate-200 bg-white lg:col-span-5"
        >
          <h2
            className="border-b border-slate-200 px-6 py-4 text-[0.7rem] font-semibold uppercase tracking-[0.12em] text-slate-500"
            id="glance-heading"
          >
            At a glance
          </h2>
          <dl className="divide-y divide-slate-200 text-sm">
            {glance.map(([k, v]) => (
              <div className="grid grid-cols-[7rem_1fr] gap-4 px-6 py-3.5" key={k}>
                <dt className="font-medium text-slate-900">{k}</dt>
                <dd className="text-slate-600">{v}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

function SyllabusC() {
  return (
    <section className="py-20" id={sectionIds.courses}>
      <div className={container}>
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className={label}>Courses</p>
            <h2 className={cn(h2, "mt-3")}>Syllabus overview</h2>
            <p className="mt-4 text-base leading-7 text-slate-600">
              Begin with no coding experience, or enter at Applied Machine Learning with a
              programming and mathematics background.
            </p>
          </div>
        </div>

        <ol className="mt-12 border-t-2 border-brand-ink">
          {courseTracks.map((track) => (
            <li
              className="grid gap-6 border-b border-slate-300 py-9 md:grid-cols-12 md:gap-8"
              key={track.id}
            >
              <div className="md:col-span-4">
                <p className="font-mono text-xs text-primary">Course {track.code}</p>
                <h3
                  className={cn(
                    serif,
                    "mt-2 text-[1.55rem] font-semibold leading-snug text-brand-ink",
                  )}
                >
                  {track.name}
                </h3>
                <p className="mt-1 text-sm text-slate-500">{track.stage}</p>
                <Link
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary underline-offset-4 hover:underline"
                  search={{ track: track.id }}
                  to="/enroll"
                >
                  Apply for this course <ArrowRight aria-hidden="true" className="size-3.5" />
                </Link>
              </div>

              <div className="md:col-span-5">
                <p className="text-[0.95rem] leading-7 text-slate-700">{track.overview}</p>
                <ol className="mt-5 grid gap-2.5 text-sm">
                  {track.topics.map((topic, i) => (
                    <li className="grid grid-cols-[4.25rem_1fr] gap-2" key={topic}>
                      <span className="text-slate-400">Unit {i + 1}</span>
                      <span className="text-slate-800">{topic}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <dl className="grid content-start gap-4 text-sm md:col-span-3 md:border-l md:border-slate-200 md:pl-6">
                <div>
                  <dt className={label}>Intended for</dt>
                  <dd className="mt-1 leading-6 text-slate-700">{track.audience}</dd>
                </div>
                <div>
                  <dt className={label}>Prerequisite</dt>
                  <dd className="mt-1 leading-6 text-slate-700">{track.prerequisite}</dd>
                </div>
                <div>
                  <dt className={label}>Tools assessed</dt>
                  <dd className="mt-1 font-mono text-[0.8rem] leading-6 text-slate-700">
                    {track.tools.length > 0 ? track.tools.join(", ") : "None required"}
                  </dd>
                </div>
              </dl>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

const transcriptExcerpt = [
  ["Foundations for AI", "A", "Python, pytest, Git, Linux"],
  ["Applied Machine Learning", "A−", "PyTorch, NumPy"],
] as const;

function LearnersC() {
  return (
    <section className="border-t border-slate-200 py-20" id={sectionIds.learners}>
      <div className={cn(container, "grid gap-12 lg:grid-cols-12")}>
        <div className="lg:col-span-5">
          <p className={label}>For job seekers</p>
          <h2 className={cn(h2, "mt-3")}>Credit for the work you actually did.</h2>
          <ul className="mt-8 grid gap-6">
            {learnerValueProps.map((prop) => (
              <li className="flex gap-3" key={prop.title}>
                <Check
                  aria-hidden="true"
                  className="mt-1 size-4 shrink-0 text-verified"
                  strokeWidth={2.5}
                />
                <span>
                  <span className="block font-semibold text-slate-900">{prop.title}</span>
                  <span className="mt-1 block text-sm leading-6 text-slate-600">{prop.body}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>

        <figure className="self-center border border-slate-300 bg-white lg:col-span-6 lg:col-start-7">
          <div className="flex items-center justify-between border-b border-slate-300 px-6 py-4">
            <span className={cn(serif, "text-lg font-semibold text-brand-ink")}>
              Transcript excerpt
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-verified">
              <span className="grid size-4 place-items-center rounded-full bg-verified">
                <Check aria-hidden="true" className="size-2.5 text-white" strokeWidth={3.5} />
              </span>
              Verified by Hanku
            </span>
          </div>
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-left">
                <th className={cn(label, "px-6 py-2.5")}>Course</th>
                <th className={cn(label, "px-3 py-2.5")}>Grade</th>
                <th className={cn(label, "px-6 py-2.5")}>Tool sign-offs</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {transcriptExcerpt.map(([course, grade, tools]) => (
                <tr key={course}>
                  <td className="px-6 py-3.5 text-slate-900">{course}</td>
                  <td className={cn(serif, "px-3 py-3.5 text-lg font-semibold text-brand-ink")}>
                    {grade}
                  </td>
                  <td className="px-6 py-3.5 font-mono text-[0.78rem] text-slate-600">{tools}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <figcaption className="border-t border-slate-200 px-6 py-3 text-xs text-slate-500">
            Illustrative format only. Not a real learner’s record.
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

const ledgerParties = ["Employer", "Hanku", "Employer", "Employer"] as const;

function HiringLedgerC() {
  return (
    <section className="border-t border-slate-200 py-20" id={sectionIds.hiring}>
      <div className={container}>
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className={label}>Hiring partners</p>
            <h2 className={cn(h2, "mt-3")}>How hiring partners work with Hanku</h2>
            <p className="mt-4 text-base leading-7 text-slate-600">
              Employers review candidates who have completed Machine Learning 2+ coursework, inspect
              graded modules and test results, and hire directly.
            </p>
          </div>
          <Link
            className="inline-flex h-11 shrink-0 items-center gap-2 self-start rounded-[3px] border border-slate-300 bg-white px-5 text-[0.9rem] font-semibold text-slate-800 hover:border-slate-400 md:self-auto"
            hash="request-candidates"
            to="/hiring-partners"
          >
            Request candidates <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </div>

        <div className="mt-12 overflow-hidden border border-slate-300 bg-white">
          <div className="hidden grid-cols-[5rem_14rem_7rem_1fr] border-b border-slate-300 bg-secondary md:grid">
            {["No.", "Step", "Party", "What happens"].map((h) => (
              <span className={cn(label, "px-5 py-3")} key={h}>
                {h}
              </span>
            ))}
          </div>
          <ol className="divide-y divide-slate-200">
            {hiringSteps.map((step, i) => (
              <li
                className="grid grid-cols-[3.5rem_1fr] gap-x-2 px-5 py-6 md:grid-cols-[5rem_14rem_7rem_1fr] md:items-baseline md:gap-0 md:px-0 md:py-5"
                key={step.title}
              >
                <span
                  className={cn(
                    serif,
                    "row-span-3 text-[2rem] font-semibold leading-none text-primary md:row-span-1 md:px-5",
                  )}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="font-semibold text-slate-900 md:px-5">{step.title}</span>
                <span className="mt-1 text-xs text-slate-500 md:mt-0 md:px-5 md:text-sm">
                  {ledgerParties[i]}
                </span>
                <span className="mt-2 text-sm leading-6 text-slate-600 md:mt-0 md:px-5">
                  {step.body}
                </span>
              </li>
            ))}
          </ol>
          <div className="flex items-baseline justify-between gap-4 border-t-2 border-brand-ink bg-secondary px-5 py-4">
            <span className="text-sm font-semibold text-slate-900">
              Finder’s fee charged to employer
            </span>
            <span className="flex items-baseline gap-3">
              <span className={cn(serif, "text-2xl font-semibold text-brand-ink")}>$0.00</span>
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-verified">
                <Check aria-hidden="true" className="size-3.5" strokeWidth={3} /> Always
              </span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

function AboutC() {
  return (
    <section className="border-t border-slate-200 bg-white py-20" id={sectionIds.about}>
      <div className={cn(container, "grid gap-12 lg:grid-cols-12")}>
        <div className="lg:col-span-5">
          <p className={label}>About</p>
          <h2 className={cn(h2, "mt-3")}>About Hanku</h2>
          <div className="mt-5 space-y-4 text-base leading-7 text-slate-600">
            <p>
              Hanku combines self-paced study with expert instruction. Learners demonstrate what
              they know through coursework, assessments, and projects, and that record goes with
              them when they apply for jobs.
            </p>
            <p>
              Employers get a clear picture of each candidate, and candidates get credit for the
              work they actually did.
            </p>
          </div>
          <address className="mt-8 border-l-2 border-primary pl-4 text-sm leading-7 not-italic text-slate-700">
            {contact.street}
            <br />
            {contact.cityLine}
            <br />
            <a className="text-primary hover:underline" href={`mailto:${contact.email}`}>
              {contact.email}
            </a>{" "}
            ·{" "}
            <a className="text-primary hover:underline" href={contact.phoneHref}>
              {contact.phone}
            </a>
          </address>
        </div>
        <div className="lg:col-span-6 lg:col-start-7">
          <h3 className={cn(serif, "text-xl font-semibold text-brand-ink")}>Common questions</h3>
          <Accordion className="mt-4 border-t border-slate-300" collapsible type="single">
            {faqs.map((item) => (
              <AccordionItem className="border-slate-300" key={item.q} value={item.q}>
                <AccordionTrigger className="py-4 text-left text-[0.95rem] font-semibold">
                  {item.q}
                </AccordionTrigger>
                <AccordionContent className="pr-8 leading-7 text-slate-600">
                  {item.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
