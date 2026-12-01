/**
 * Option F — "First-time & career-switcher student guide": calm, step-by-step, written to the learner.
 * Self-contained: delete this folder, public/images/cohort/, and src/routes/design-6.tsx to remove it.
 */
import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, BadgeCheck, Mail, MapPin, Phone } from "lucide-react";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { contact, courseTracks, SAMPLE_TUITION_NOTE, sectionIds } from "@/designs/shared/content";
import { useTuitionEstimate } from "@/designs/shared/use-tuition-estimate";
import { cn } from "@/lib/utils";

import { container, cream, display, focus, FooterF, HeaderF } from "./chrome";
import { situations, studentFaqs, studyFlow, type SituationId } from "./data";
import { PickerF } from "./picker";

type Estimate = ReturnType<typeof useTuitionEstimate>;

const scrollTo = (id: string) =>
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

export function OptionF() {
  const [situation, setSituation] = useState<SituationId>("new-to-code");
  const est = useTuitionEstimate("foundations");

  return (
    <div className="min-h-screen bg-white font-sans text-brand-ink [&_section[id]]:scroll-mt-28">
      <HeaderF />
      <main>
        <HeroF />
        <PickerF
          onChange={(id) => {
            setSituation(id);
            const track = situations.find((s) => s.id === id)?.track;
            if (track) est.setTrackId(track);
          }}
          onSeeTuition={() => scrollTo(sectionIds.enroll)}
          value={situation}
        />
        <StudyFlowF />
        <GettingHiredF />
        <TuitionF est={est} />
        <AboutF />
      </main>
      <FooterF />
    </div>
  );
}

function Title({ eyebrow, title, intro }: { eyebrow: string; title: string; intro?: string }) {
  return (
    <div className="max-w-2xl">
      <p className="text-sm font-semibold text-primary">{eyebrow}</p>
      <h2
        className={cn(
          display,
          "mt-3 text-[2.1rem] font-extrabold leading-tight tracking-[-0.025em] text-brand-ink sm:text-[2.5rem]",
        )}
      >
        {title}
      </h2>
      {intro ? <p className="mt-4 text-[1.0625rem] leading-8 text-slate-600">{intro}</p> : null}
    </div>
  );
}

/* ------------------------------------------------------------------ */

function HeroF() {
  return (
    <section className={`${cream}`} id="top">
      <div
        className={cn(
          container,
          "grid items-center gap-12 py-16 sm:py-24 lg:grid-cols-12 lg:gap-16",
        )}
      >
        <div className="lg:col-span-6">
          <p className="text-sm font-semibold text-primary">
            For first-time learners and career switchers
          </p>
          <h1
            className={cn(
              display,
              "mt-5 text-[2.5rem] font-extrabold leading-[1.1] tracking-[-0.03em] text-brand-ink sm:text-[3.25rem]",
            )}
          >
            Learn AI and machine learning step by step, even if you’re starting from scratch.
          </h1>
          <p className="mt-6 max-w-[36rem] text-[1.1rem] leading-8 text-slate-600">
            Every course is hands-on: you practise on real exercises, get feedback on your work, and
            build a verified transcript as you go. When you’re ready to look for work, hiring
            partners can reach you directly, with zero placement fees.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a
              className={`inline-flex h-12 items-center gap-2 rounded-full bg-primary px-6 text-[0.95rem] font-semibold text-white transition-colors hover:bg-primary/90 ${focus}`}
              href={`#${sectionIds.courses}`}
            >
              Pick Your Starting Course <ArrowRight aria-hidden="true" className="size-4" />
            </a>
            <a
              className={`inline-flex h-12 items-center rounded-full border border-[#E0DACF] bg-white px-6 text-[0.95rem] font-semibold text-brand-ink transition-colors hover:border-brand-ink/30 ${focus}`}
              href={`#${sectionIds.enroll}`}
            >
              Check Tuition (USD / INR)
            </a>
          </div>
        </div>

        <figure className="lg:col-span-6">
          <div className="overflow-hidden rounded-[1.75rem]">
            <img
              alt="An instructor and a learner going through work together on a laptop"
              className="aspect-[4/3] w-full object-cover"
              decoding="async"
              src="/images/cohort/mentor-feedback.jpg"
            />
          </div>
          <figcaption className="mt-4 flex gap-3 px-1 text-[0.95rem] leading-7 text-slate-600">
            <span aria-hidden="true" className="mt-2.5 h-px w-6 shrink-0 bg-primary" />
            You won’t be learning alone. Instructors review your work and explain how to improve it.
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

function StudyFlowF() {
  return (
    <section className={`${cream} py-20 sm:py-28`} id="study-flow">
      <div className={container}>
        <Title
          eyebrow="Your week, step by step"
          intro="Most students spend 4–6 hours a week. Here’s how that time turns into skills, and into a record you can show."
          title="What a week of study looks like"
        />
        <ol className="relative mt-14 grid gap-10 md:grid-cols-5 md:gap-6">
          <span
            aria-hidden="true"
            className="absolute top-5 right-[10%] left-[10%] hidden h-0.5 bg-gradient-to-r from-brand-blue via-brand-indigo to-verified md:block"
          />
          {studyFlow.map((s, i) => {
            const last = i === studyFlow.length - 1;
            return (
              <li className="relative flex gap-4 md:block" key={s.step}>
                <span
                  className={cn(
                    display,
                    "relative grid size-10 shrink-0 place-items-center rounded-full text-sm font-bold ring-[6px] ring-[#FAF8F5]",
                    last ? "bg-verified text-white" : "bg-white text-primary ring-offset-0",
                  )}
                >
                  {last ? <BadgeCheck aria-hidden="true" className="size-5" /> : i + 1}
                </span>
                <div className="md:mt-5">
                  <h3 className={cn(display, "text-lg font-bold text-brand-ink")}>{s.step}</h3>
                  <p className="text-sm font-medium text-slate-500">{s.time}</p>
                  <p className="mt-2 text-[0.95rem] leading-7 text-slate-600">{s.body}</p>
                </div>
              </li>
            );
          })}
        </ol>
        <p className="mt-12 text-sm text-slate-500">
          Time per step is a guide. Some weeks are reading-heavy, others are mostly practice.
        </p>
      </div>
    </section>
  );
}

function GettingHiredF() {
  return (
    <section className="bg-white py-20 sm:py-28" id={sectionIds.learners}>
      <div className={cn(container, "grid gap-12 lg:grid-cols-12 lg:gap-16")}>
        <div className="lg:col-span-5">
          <Title
            eyebrow="For job seekers"
            intro="Your transcript isn’t a list of things you say you can do. It’s a record of work that was checked."
            title="When you’re ready to look for work"
          />
        </div>
        <div className="lg:col-span-7">
          <ul className="grid gap-8">
            {[
              [
                "Your work speaks for you",
                "Each course you finish, your grade, and the tools you were signed off on (pytest, Git, Linux, PyTorch) are on your verified transcript.",
              ],
              [
                "Employers come to you",
                "Once you’ve completed Machine Learning 2+ coursework, hiring partners can review your record and contact you directly.",
              ],
              [
                "No fees to get hired",
                "There’s no placement fee for you, and employers pay zero finder’s fees.",
              ],
            ].map(([title, body]) => (
              <li className="flex gap-4" key={title}>
                <BadgeCheck aria-hidden="true" className="mt-1 size-6 shrink-0 text-verified" />
                <div>
                  <h3 className={cn(display, "text-lg font-bold text-brand-ink")}>{title}</h3>
                  <p className="mt-1 max-w-[60ch] text-[0.975rem] leading-7 text-slate-600">
                    {body}
                  </p>
                </div>
              </li>
            ))}
          </ul>
          <Link
            className={`mt-10 inline-flex items-center gap-1.5 text-sm font-semibold text-primary underline-offset-4 hover:underline ${focus}`}
            to="/hiring-partners"
          >
            How hiring partners work with Hanku{" "}
            <ArrowRight aria-hidden="true" className="size-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

function TuitionF({ est }: { est: Estimate }) {
  const track = courseTracks.find((t) => t.id === est.trackId);

  return (
    <section className={`${cream} py-20 sm:py-28`} id={sectionIds.enroll}>
      <div className={container}>
        <Title
          eyebrow="Tuition and questions"
          intro="See tuition in US dollars or Indian rupees, and read answers to the questions new students ask most."
          title="What it costs, and what you might be wondering"
        />
        <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="rounded-3xl bg-white p-6 shadow-[0_24px_60px_-40px_rgba(34,31,71,0.45)] sm:p-8 lg:col-span-5">
            <p className="text-sm font-semibold text-brand-ink">Course</p>
            <div aria-label="Course" className="mt-3 grid gap-2" role="radiogroup">
              {courseTracks.map((t) => {
                const active = est.trackId === t.id;
                return (
                  <button
                    aria-checked={active}
                    className={cn(
                      "flex h-12 cursor-pointer items-center justify-between rounded-xl px-4 text-left text-[0.95rem] transition-colors",
                      active
                        ? "bg-accent font-semibold text-primary"
                        : "text-slate-700 hover:bg-[#FAF8F5]",
                      focus,
                    )}
                    key={t.id}
                    onClick={() => est.setTrackId(t.id)}
                    role="radio"
                    type="button"
                  >
                    {t.name}
                    <span
                      className={cn(
                        "size-4 rounded-full border-2",
                        active ? "border-primary bg-primary" : "border-slate-300",
                      )}
                    />
                  </button>
                );
              })}
            </div>

            <div className="mt-6 flex items-center justify-between gap-3">
              <p className="text-sm font-semibold text-brand-ink">Show in</p>
              <div
                aria-label="Currency"
                className="inline-flex rounded-full bg-[#FAF8F5] p-1"
                role="radiogroup"
              >
                {(["USD", "INR"] as const).map((c) => (
                  <button
                    aria-checked={est.currency === c}
                    className={cn(
                      "h-9 cursor-pointer rounded-full px-4 text-sm font-semibold transition-colors",
                      est.currency === c
                        ? "bg-primary text-white"
                        : "text-slate-600 hover:text-brand-ink",
                      focus,
                    )}
                    key={c}
                    onClick={() => est.setCurrency(c)}
                    role="radio"
                    type="button"
                  >
                    {c === "USD" ? "$ USD" : "₹ INR"}
                  </button>
                ))}
              </div>
            </div>

            <p className="mt-8 text-sm text-slate-500">Estimated tuition for {track?.name}</p>
            <p
              aria-live="polite"
              className={cn(
                display,
                "mt-1 text-[2.75rem] font-extrabold leading-none tracking-tight text-brand-ink",
              )}
            >
              {est.display}
            </p>
            <p className="mt-2 text-[0.95rem] text-slate-500">About {est.alternate}</p>

            <label className="mt-6 flex items-center justify-between gap-4 border-t border-[#EFEBE4] pt-5 text-sm text-slate-600">
              Exchange rate (₹ per $1)
              <input
                className="h-11 w-28 rounded-xl border border-[#E7E2D9] px-3 text-right tabular-nums text-brand-ink outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                inputMode="decimal"
                min="0.01"
                onChange={(e) => est.setRateInput(e.target.value)}
                step="0.01"
                type="number"
                value={est.rateInput}
              />
            </label>
            <p className="mt-4 text-xs leading-5 text-slate-500">{SAMPLE_TUITION_NOTE}</p>
            <Link
              className={`mt-6 flex h-12 items-center justify-center gap-2 rounded-full bg-primary text-[0.95rem] font-semibold text-white hover:bg-primary/90 ${focus}`}
              search={{ track: est.trackId }}
              to="/enroll"
            >
              Start your application <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          </div>

          <Accordion
            className="lg:col-span-7"
            collapsible
            defaultValue={studentFaqs[0]?.q}
            type="single"
          >
            {studentFaqs.map((f) => (
              <AccordionItem className="border-[#E7E2D9]" key={f.q} value={f.q}>
                <AccordionTrigger
                  className={cn(
                    display,
                    "py-5 text-left text-[1.05rem] font-bold text-brand-ink hover:no-underline",
                  )}
                >
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="max-w-[62ch] text-[0.975rem] leading-7 text-slate-600">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}

function AboutF() {
  return (
    <section className="bg-white py-20 sm:py-24" id={sectionIds.about}>
      <div className={cn(container, "grid gap-12 lg:grid-cols-12 lg:items-center")}>
        <div className="lg:col-span-7">
          <Title
            eyebrow="About Hanku"
            intro="Hanku combines self-paced study with expert instruction. You show what you know through coursework, assessments, and projects, and that record goes with you when you apply for jobs."
            title="A place to learn AI properly"
          />
        </div>
        <address className="grid gap-4 text-[0.975rem] not-italic text-slate-700 lg:col-span-4 lg:col-start-9">
          <p className="flex gap-3">
            <MapPin aria-hidden="true" className="mt-1 size-4 shrink-0 text-primary" />
            <span>
              {contact.street}
              <br />
              {contact.cityLine}
            </span>
          </p>
          <a className="flex gap-3 hover:text-primary" href={`mailto:${contact.email}`}>
            <Mail aria-hidden="true" className="mt-1 size-4 shrink-0 text-primary" />
            {contact.email}
          </a>
          <a className="flex gap-3 hover:text-primary" href={contact.phoneHref}>
            <Phone aria-hidden="true" className="mt-1 size-4 shrink-0 text-primary" />
            {contact.phone}
          </a>
        </address>
      </div>
    </section>
  );
}
