/**
 * Option D — Video-first classroom & mentor experience.
 * Self-contained: delete this folder and src/routes/design-4.tsx to remove it.
 */
import { Link } from "@tanstack/react-router";
import { ArrowRight, BadgeCheck, Calculator, Clock3, MessageSquareText } from "lucide-react";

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
  SAMPLE_TUITION_NOTE,
  sectionIds,
  type TrackId,
} from "@/designs/shared/content";
import { useTuitionEstimate } from "@/designs/shared/use-tuition-estimate";
import { cn } from "@/lib/utils";

import { container, display, FooterD, HeaderD } from "./chrome";
import { HeroD } from "./hero";
import { useLabPlayer } from "./lab-state";
import { WeekD } from "./week";

type Estimate = ReturnType<typeof useTuitionEstimate>;

const builds: Record<TrackId, string> = {
  intro: "An AI adoption plan for a real workflow in your team",
  foundations: "A tested Python service deployed on Linux, under Git",
  applied: "Trained, evaluated PyTorch models and a transformer project",
};

export function OptionD() {
  const player = useLabPlayer();
  const est = useTuitionEstimate("foundations");

  const openCalculator = (trackId: TrackId) => {
    est.setTrackId(trackId);
    document.getElementById(sectionIds.enroll)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-[#FBF9F5] font-sans text-brand-ink [&_section[id]]:scroll-mt-28">
      <HeaderD />
      <main>
        <HeroD player={player} />
        <WeekD id="week" />
        <TracksD onCalculator={openCalculator} />
        <JobSeekersD />
        <PartnersD />
        <CalculatorD est={est} />
        <AboutD />
      </main>
      <FooterD />
    </div>
  );
}

function Heading({
  eyebrow,
  title,
  body,
  className,
}: {
  eyebrow: string;
  title: string;
  body?: string;
  className?: string;
}) {
  return (
    <div className={cn("max-w-2xl", className)}>
      <p className="text-sm font-semibold text-brand-purple">{eyebrow}</p>
      <h2
        className={cn(
          display,
          "mt-2 text-[2.2rem] font-extrabold leading-tight tracking-[-0.03em] text-brand-ink sm:text-[2.75rem]",
        )}
      >
        {title}
      </h2>
      {body ? <p className="mt-4 text-[1.0625rem] leading-8 text-brand-ink/70">{body}</p> : null}
    </div>
  );
}

/* ------------------------------------------------------------------ */

function TracksD({ onCalculator }: { onCalculator: (id: TrackId) => void }) {
  return (
    <section className="py-20 sm:py-24" id={sectionIds.courses}>
      <div className={container}>
        <Heading
          body="Three tracks, one progression. Start with no coding at all, or join Applied Machine Learning if you already program."
          eyebrow="Learning paths"
          title="Choose the lab you want to be in."
        />

        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {courseTracks.map((track, i) => (
            <article
              className="flex flex-col overflow-hidden rounded-[1.75rem] border border-[#E6E0D5] bg-white"
              key={track.id}
            >
              <div className="border-b border-[#ECE7DE] bg-[#F7F4EE] px-6 py-5">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-brand-ink/55">Path {i + 1} of 3</span>
                  <span className="text-xs font-semibold text-brand-ink/60">{track.stage}</span>
                </div>
                <h3 className={cn(display, "mt-2 text-[1.6rem] font-bold leading-tight")}>
                  {track.name}
                </h3>
              </div>

              <div className="flex flex-1 flex-col px-6 py-6">
                <p className="text-sm font-semibold text-brand-ink">What you’ll build</p>
                <p className="mt-1 text-[0.95rem] leading-7 text-brand-ink/70">
                  {builds[track.id]}
                </p>

                <dl className="mt-6 grid grid-cols-2 gap-4 border-y border-[#F1ECE3] py-4 text-sm">
                  <div>
                    <dt className="text-xs text-brand-ink/55">Prerequisite</dt>
                    <dd className="mt-0.5 font-medium text-brand-ink">{track.prerequisite}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-brand-ink/55">Time</dt>
                    <dd className="mt-0.5 inline-flex items-center gap-1.5 font-medium text-brand-ink">
                      <Clock3 aria-hidden="true" className="size-3.5 text-primary" />
                      4–6 hrs / week
                    </dd>
                  </div>
                </dl>

                <ul className="mt-5 grid gap-2 text-sm leading-6 text-brand-ink/75">
                  {track.topics.map((topic) => (
                    <li className="flex gap-2.5" key={topic}>
                      <span
                        aria-hidden="true"
                        className="mt-2.5 size-1 shrink-0 rounded-full bg-brand-purple"
                      />
                      {topic}
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {(track.tools.length > 0 ? track.tools : ["No tooling required"]).map((tool) => (
                    <span
                      className="rounded-lg bg-[#F5F1EA] px-2 py-1 font-mono text-[0.7rem] text-brand-ink/70"
                      key={tool}
                    >
                      {tool}
                    </span>
                  ))}
                </div>

                <div className="mt-auto grid grid-cols-2 gap-2 pt-7">
                  <Link
                    className="inline-flex h-11 items-center justify-center gap-1.5 rounded-xl bg-primary text-sm font-semibold text-white transition-colors hover:bg-primary/90"
                    search={{ track: track.id }}
                    to="/enroll"
                  >
                    Enroll <ArrowRight aria-hidden="true" className="size-4" />
                  </Link>
                  <button
                    className="inline-flex h-11 cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-[#E3DDD2] text-sm font-semibold text-brand-ink transition-colors hover:border-brand-ink/30"
                    onClick={() => onCalculator(track.id)}
                    type="button"
                  >
                    <Calculator aria-hidden="true" className="size-4 text-primary" />
                    USD–INR
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

function JobSeekersD() {
  return (
    <section className="pb-20 sm:pb-24" id={sectionIds.learners}>
      <div className={cn(container, "grid gap-12 lg:grid-cols-12 lg:items-center")}>
        <div className="lg:col-span-5">
          <Heading
            eyebrow="For job seekers"
            title="Your lab work becomes your record."
            body="Everything an instructor reviews and signs off is added to a verified transcript. When you apply for jobs, employers read the work, not a list of claims."
          />
          <ul className="mt-8 grid gap-5">
            {learnerValueProps.map((prop) => (
              <li className="flex gap-3" key={prop.title}>
                <BadgeCheck aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-verified" />
                <span>
                  <span className="block font-semibold">{prop.title}</span>
                  <span className="mt-1 block text-sm leading-6 text-brand-ink/70">
                    {prop.body}
                  </span>
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative lg:col-span-6 lg:col-start-7">
          <div className="rounded-[1.75rem] border border-[#E6E0D5] bg-white p-6 sm:p-8">
            <div className="flex items-center justify-between gap-3">
              <p className={cn(display, "text-lg font-bold")}>Transcript · sample</p>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-verified/10 px-2.5 py-1 text-xs font-semibold text-verified">
                <BadgeCheck aria-hidden="true" className="size-3.5" /> Verified
              </span>
            </div>
            <ul className="mt-5 divide-y divide-[#F1ECE3]">
              {[
                ["Foundations for AI", "pytest · Git · Linux", "A"],
                ["Applied Machine Learning", "PyTorch · NumPy", "A−"],
              ].map(([course, tools, grade]) => (
                <li className="flex items-center justify-between gap-4 py-3.5" key={course}>
                  <span>
                    <span className="block text-sm font-semibold">{course}</span>
                    <span className="block font-mono text-[0.72rem] text-brand-ink/55">
                      {tools}
                    </span>
                  </span>
                  <span className={cn(display, "text-2xl font-bold text-primary")}>{grade}</span>
                </li>
              ))}
            </ul>
            <div className="mt-4 flex gap-3 rounded-2xl bg-[#F7F4EE] p-4 text-sm leading-6 text-brand-ink/75">
              <MessageSquareText
                aria-hidden="true"
                className="mt-0.5 size-4 shrink-0 text-primary"
              />
              <p>
                <span className="font-semibold text-brand-ink">Instructor note:</span> “Clear
                evaluation write-up; compared the DQN against a Q-learning baseline.”
              </p>
            </div>
            <p className="mt-4 text-xs text-brand-ink/50">
              Illustrative format, not a real learner.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function PartnersD() {
  return (
    <section className="pb-20 sm:pb-24" id={sectionIds.hiring}>
      <div className={container}>
        <div className="rounded-[2rem] bg-brand-ink px-6 py-12 text-white sm:px-12 sm:py-14">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-white/60">For hiring partners</p>
              <h2
                className={cn(
                  display,
                  "mt-2 text-[2rem] font-extrabold leading-tight tracking-[-0.03em] sm:text-[2.5rem]",
                )}
              >
                Meet ML 2+ candidates. Pay zero finder’s fees.
              </h2>
            </div>
            <Link
              className="inline-flex h-12 shrink-0 items-center gap-2 self-start rounded-xl bg-white px-6 text-[0.95rem] font-semibold text-brand-ink transition-colors hover:bg-accent lg:self-auto"
              hash="request-candidates"
              to="/hiring-partners"
            >
              Request candidates <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          </div>
          <ol className="mt-10 grid gap-px overflow-hidden rounded-2xl bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
            {hiringSteps.map((step, i) => (
              <li className="bg-brand-ink p-5" key={step.title}>
                <span className={cn(display, "text-sm font-bold text-[#B9BDF2]")}>0{i + 1}</span>
                <p className="mt-2 font-semibold">{step.title}</p>
                <p className="mt-1 text-sm leading-6 text-white/70">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

function CalculatorD({ est }: { est: Estimate }) {
  const track = courseTracks.find((t) => t.id === est.trackId);

  return (
    <section className="border-t border-[#ECE7DE] bg-white py-20 sm:py-24" id={sectionIds.enroll}>
      <div className={cn(container, "grid gap-12 lg:grid-cols-12 lg:items-center")}>
        <div className="lg:col-span-5">
          <Heading
            body="Pick a track and see tuition in US dollars or Indian rupees. Change the exchange rate if you want to check it against today’s rate."
            eyebrow="Enrollment"
            title="USD–INR tuition calculator"
          />
          <p className="mt-6 text-sm text-brand-ink/60">
            Questions before you apply?{" "}
            <a
              className="font-semibold text-primary underline-offset-4 hover:underline"
              href={`mailto:${contact.email}`}
            >
              {contact.email}
            </a>
          </p>
        </div>

        <div className="rounded-[1.75rem] border border-[#E6E0D5] bg-[#FBF9F5] p-6 sm:p-8 lg:col-span-6 lg:col-start-7">
          <div aria-label="Course" className="grid gap-2 sm:grid-cols-3" role="radiogroup">
            {courseTracks.map((t) => (
              <button
                aria-checked={est.trackId === t.id}
                className={cn(
                  "cursor-pointer rounded-xl border px-3 py-2.5 text-left text-sm font-semibold transition-colors",
                  est.trackId === t.id
                    ? "border-primary bg-white text-primary shadow-sm"
                    : "border-[#E3DDD2] text-brand-ink/70 hover:bg-white",
                )}
                key={t.id}
                onClick={() => est.setTrackId(t.id)}
                role="radio"
                type="button"
              >
                {t.name}
              </button>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-sm text-brand-ink/60">{track?.name} · sample tuition</p>
              <p
                aria-live="polite"
                className={cn(display, "mt-1 text-5xl font-extrabold tracking-tight")}
              >
                {est.display}
              </p>
              <p className="mt-1 font-mono text-sm text-brand-ink/55">≈ {est.alternate}</p>
            </div>
            <div
              aria-label="Currency"
              className="inline-flex rounded-xl border border-[#E3DDD2] bg-white p-1"
              role="radiogroup"
            >
              {(["USD", "INR"] as const).map((c) => (
                <button
                  aria-checked={est.currency === c}
                  className={cn(
                    "h-8 cursor-pointer rounded-lg px-3 text-xs font-semibold transition-colors",
                    est.currency === c
                      ? "bg-brand-ink text-white"
                      : "text-brand-ink/60 hover:text-brand-ink",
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

          <label className="mt-6 flex items-center justify-between gap-4 border-t border-[#ECE7DE] pt-5 text-sm text-brand-ink/70">
            Exchange rate (₹ per $1)
            <input
              className="h-10 w-28 rounded-xl border border-[#E3DDD2] bg-white px-3 text-right font-mono text-sm text-brand-ink outline-none focus:border-primary focus:ring-2 focus:ring-primary/15"
              inputMode="decimal"
              min="0.01"
              onChange={(e) => est.setRateInput(e.target.value)}
              step="0.01"
              type="number"
              value={est.rateInput}
            />
          </label>

          <p className="mt-5 text-xs leading-5 text-brand-ink/55">{SAMPLE_TUITION_NOTE}</p>

          <Link
            className="mt-6 flex h-12 items-center justify-center gap-2 rounded-xl bg-primary text-[0.95rem] font-semibold text-white transition-colors hover:bg-primary/90"
            search={{ track: est.trackId }}
            to="/enroll"
          >
            Enroll in {track?.name} <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

function AboutD() {
  return (
    <section className="py-20 sm:py-24" id={sectionIds.about}>
      <div className={cn(container, "grid gap-12 lg:grid-cols-12")}>
        <div className="lg:col-span-5">
          <Heading
            eyebrow="About Hanku"
            title="Taught by people who review your code."
            body="Hanku combines self-paced study with expert instruction. Learners show what they know through coursework, assessments, and projects, and that record goes with them when they apply for jobs. Based in Malvern, Pennsylvania."
          />
        </div>
        <div className="lg:col-span-6 lg:col-start-7">
          <Accordion className="grid gap-2" collapsible type="single">
            {faqs.map((item) => (
              <AccordionItem
                className="rounded-2xl border border-[#E6E0D5] bg-white px-5 last:border-b"
                key={item.q}
                value={item.q}
              >
                <AccordionTrigger className="py-4 text-left text-[0.95rem] font-semibold hover:no-underline">
                  {item.q}
                </AccordionTrigger>
                <AccordionContent className="leading-7 text-brand-ink/70">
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
