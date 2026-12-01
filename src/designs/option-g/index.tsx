/**
 * Option G — "Hands-on skills & course roadmap": the concrete progression from fundamentals to job-ready ML.
 * Self-contained: delete this folder and src/routes/design-7.tsx to remove it.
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
import { contact, courseTracks, sectionIds } from "@/designs/shared/content";
import { cn } from "@/lib/utils";

import { container, focus, FooterG, HeaderG, heading, sky } from "./chrome";
import { stages, stageStyles } from "./data";
import { EnrollG } from "./enroll";
import { ProgressionG } from "./progression";

type StageN = 1 | 2 | 3;

const scrollTo = (id: string) =>
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

export function OptionG() {
  const [stage, setStage] = useState<StageN>(2);
  const trackId = stages.find((s) => s.n === stage)?.track ?? "foundations";

  const openStage = (n: StageN) => {
    setStage(n);
    scrollTo(sectionIds.courses);
  };

  return (
    <div className="min-h-screen bg-white font-sans text-brand-ink antialiased [&_section[id]]:scroll-mt-28">
      <HeaderG />
      <main>
        <HeroG onStage={openStage} stage={stage} />
        <ProgressionG onStage={setStage} stage={stage} />
        <ProofG />
        <EnrollG
          onTrack={(id) => {
            const n = stages.find((s) => s.track === id)?.n;
            if (n) setStage(n);
          }}
          trackId={trackId}
        />
        <AboutG />
      </main>
      <FooterG />
    </div>
  );
}

/* ------------------------------------------------------------------ */

function HeroG({ stage, onStage }: { stage: StageN; onStage: (n: StageN) => void }) {
  return (
    <section className="bg-gradient-to-b from-[#F4F7FB] to-white" id="top">
      <div
        className={cn(
          container,
          "grid items-center gap-12 py-16 sm:py-24 lg:grid-cols-12 lg:gap-14",
        )}
      >
        <div className="lg:col-span-7">
          <p className="text-sm font-medium text-primary">
            Hands-on AI engineering, stage by stage
          </p>
          <h1 className={cn(heading, "mt-4 text-[2.5rem] leading-[1.08] sm:text-[3.4rem]")}>
            Turn coursework into real engineering skill, and proof you have it.
          </h1>
          <p className="mt-6 max-w-[38rem] text-[1.0625rem] leading-8 text-slate-600">
            Three stages take you from AI literacy to job-ready machine learning. Every lab you
            finish is checked and reviewed, and what you complete becomes a verified transcript.
          </p>

          <div className="mt-9">
            <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
              Jump to a stage
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {stages.map((s) => {
                const t = courseTracks.find((c) => c.id === s.track);
                return (
                  <button
                    className={cn(
                      "inline-flex h-10 cursor-pointer items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 text-sm text-brand-ink transition-colors hover:border-slate-300",
                      focus,
                    )}
                    key={s.n}
                    onClick={() => onStage(s.n)}
                    type="button"
                  >
                    <span className={cn("size-2 rounded-full", stageStyles[s.n].dot)} />
                    <span className="text-slate-500">{s.n}.</span> {t?.name}
                  </button>
                );
              })}
              <a
                className={`inline-flex h-10 items-center gap-1.5 rounded-lg bg-primary px-4 text-sm font-medium text-white hover:bg-primary/90 ${focus}`}
                href={`#${sectionIds.enroll}`}
              >
                Enroll <ArrowRight aria-hidden="true" className="size-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Skill stack */}
        <div className="lg:col-span-5">
          <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
            Your skill stack
          </p>
          <ol className="mt-3 flex flex-col-reverse gap-2">
            {stages.map((s) => {
              const t = courseTracks.find((c) => c.id === s.track);
              const active = s.n === stage;
              const items =
                s.tools.length > 0 ? s.tools : ["AI literacy", "Automation", "ML concepts"];
              return (
                <li key={s.n}>
                  <button
                    aria-label={`Open Stage ${s.n}: ${t?.name}`}
                    className={cn(
                      "w-full cursor-pointer rounded-xl border p-4 text-left transition-all duration-200",
                      active
                        ? "border-primary bg-white shadow-[0_12px_30px_-20px_rgba(72,80,184,0.7)]"
                        : "border-slate-200 bg-white/70 hover:border-slate-300",
                      focus,
                    )}
                    onClick={() => onStage(s.n)}
                    type="button"
                  >
                    <span className="flex items-center justify-between gap-3">
                      <span className="flex items-center gap-2 text-sm font-medium text-brand-ink">
                        <span className={cn("size-2 rounded-full", stageStyles[s.n].dot)} />
                        Stage {s.n} · {t?.name}
                      </span>
                      <span className="text-xs text-slate-400">{items.length}</span>
                    </span>
                    <span className="mt-2.5 flex flex-wrap gap-1">
                      {items.map((tool) => (
                        <span
                          className={cn(
                            "rounded px-1.5 py-0.5 font-mono text-[0.7rem] text-brand-ink",
                            stageStyles[s.n].soft,
                          )}
                          key={tool}
                        >
                          {tool}
                        </span>
                      ))}
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
          <p className="mt-3 text-xs text-slate-500">Each stage builds on the one below it.</p>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

function ProofG() {
  return (
    <section className="py-20 sm:py-24" id={sectionIds.learners}>
      <div className={container}>
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-primary">For job seekers</p>
          <h2 className={cn(heading, "mt-2 text-[2rem] leading-tight sm:text-[2.5rem]")}>
            Proof of skill that helps you get hired
          </h2>
        </div>
        <ul className="mt-12 grid gap-10 md:grid-cols-3">
          {[
            [
              "A verified transcript",
              "Your courses, grades, and tool sign-offs, all from work that was checked and reviewed. Not self-reported skills.",
            ],
            [
              "ML 2+ opens doors",
              "Complete Machine Learning 2+ coursework and you become eligible for direct introductions to hiring partners.",
            ],
            [
              "Zero finder’s fees",
              "Employers hire you directly and pay no finder’s fee, so nothing stands between you and an offer.",
            ],
          ].map(([title, body]) => (
            <li key={title}>
              <BadgeCheck aria-hidden="true" className="size-6 text-verified" />
              <h3 className={cn(heading, "mt-4 text-lg")}>{title}</h3>
              <p className="mt-2 text-[0.95rem] leading-7 text-slate-600">{body}</p>
            </li>
          ))}
        </ul>
        <Link
          className={`mt-10 inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline ${focus}`}
          to="/hiring-partners"
        >
          How hiring partners work with Hanku <ArrowRight aria-hidden="true" className="size-3.5" />
        </Link>
      </div>
    </section>
  );
}

const faqs = [
  [
    "Can I skip a stage?",
    "Yes, if you already have the grounding. Applied Machine Learning needs comfortable programming and basic maths, from Foundations or a degree. Intro to AI is optional for anyone planning to code.",
  ],
  [
    "How much time does each stage take?",
    "Plan on 4–6 hours a week. Study is self-paced, with expert instruction alongside it.",
  ],
  [
    "What exactly goes on my transcript?",
    "Each course you complete, your grade, and the tools you were signed off on, such as pytest, Git, Linux, and PyTorch.",
  ],
  [
    "When can employers contact me?",
    "Once you complete Machine Learning 2+ coursework. Hiring partners review your record and contact you directly, with zero finder’s fees.",
  ],
] as const;

function AboutG() {
  return (
    <section className={`${sky} border-t border-slate-200 py-20 sm:py-24`} id={sectionIds.about}>
      <div className={cn(container, "grid gap-12 lg:grid-cols-12")}>
        <div className="lg:col-span-5">
          <p className="text-sm font-medium text-primary">About Hanku</p>
          <h2 className={cn(heading, "mt-2 text-[2rem] leading-tight")}>
            Based in Malvern, Pennsylvania
          </h2>
          <p className="mt-4 text-base leading-7 text-slate-600">
            Hanku combines self-paced study with expert instruction. You show what you know through
            coursework, assessments, and projects, and that record goes with you when you apply for
            jobs.
          </p>
          <address className="mt-8 grid gap-3 text-sm not-italic text-slate-700">
            <p className="flex gap-2.5">
              <MapPin aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-primary" />
              <span>
                {contact.street}, {contact.cityLine}
              </span>
            </p>
            <a className="flex gap-2.5 hover:text-primary" href={`mailto:${contact.email}`}>
              <Mail aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-primary" />
              {contact.email}
            </a>
            <a className="flex gap-2.5 hover:text-primary" href={contact.phoneHref}>
              <Phone aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-primary" />
              {contact.phone}
            </a>
          </address>
        </div>
        <Accordion className="lg:col-span-6 lg:col-start-7" collapsible type="single">
          {faqs.map(([q, a]) => (
            <AccordionItem className="border-slate-200" key={q} value={q}>
              <AccordionTrigger className="py-4 text-left text-[0.975rem] font-medium hover:no-underline">
                {q}
              </AccordionTrigger>
              <AccordionContent className="max-w-[62ch] text-[0.95rem] leading-7 text-slate-600">
                {a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
