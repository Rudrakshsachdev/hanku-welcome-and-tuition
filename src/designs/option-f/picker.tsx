import { Link } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";

import { contact, courseTracks, sectionIds } from "@/designs/shared/content";
import { cn } from "@/lib/utils";

import { container, display, focus } from "./chrome";
import { situations, type SituationId } from "./data";

export function PickerF({
  value,
  onChange,
  onSeeTuition,
}: {
  value: SituationId;
  onChange: (id: SituationId) => void;
  onSeeTuition: () => void;
}) {
  const situation = situations.find((s) => s.id === value) ?? situations[0]!;
  const track = courseTracks.find((t) => t.id === situation.track) ?? courseTracks[0]!;

  return (
    <section className="bg-white py-20 sm:py-28" id={sectionIds.courses}>
      <div className={container}>
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-primary">Pick your starting course</p>
          <h2
            className={cn(
              display,
              "mt-3 text-[2.1rem] font-extrabold leading-tight tracking-[-0.025em] text-brand-ink sm:text-[2.6rem]",
            )}
          >
            Which course fits where you are right now?
          </h2>
          <p className="mt-4 text-[1.0625rem] leading-8 text-slate-600">
            Choose the one that sounds most like you. You can always change your mind, and an
            advisor is happy to help you decide.
          </p>
        </div>

        <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Situations */}
          <fieldset className="lg:col-span-5">
            <legend className="text-sm font-semibold text-slate-500">Right now, I have…</legend>
            <div className="mt-4 grid gap-3">
              {situations.map((s) => {
                const active = s.id === value;
                return (
                  <label
                    className={cn(
                      "flex cursor-pointer gap-4 rounded-2xl border-2 p-5 transition-colors has-[:focus-visible]:ring-4 has-[:focus-visible]:ring-primary/20",
                      active
                        ? "border-primary bg-accent/50"
                        : "border-[#EFEBE4] hover:border-[#E0DACF] hover:bg-[#FAF8F5]",
                    )}
                    key={s.id}
                  >
                    <input
                      checked={active}
                      className="sr-only"
                      name="starting-point"
                      onChange={() => onChange(s.id)}
                      type="radio"
                    />
                    <span
                      aria-hidden="true"
                      className={cn(
                        "mt-1 grid size-5 shrink-0 place-items-center rounded-full border-2",
                        active ? "border-primary bg-primary" : "border-slate-300",
                      )}
                    >
                      {active ? <span className="size-1.5 rounded-full bg-white" /> : null}
                    </span>
                    <span>
                      <span
                        className={cn(display, "block text-[1.05rem] font-bold text-brand-ink")}
                      >
                        {s.label}
                      </span>
                      <span className="mt-1 block text-[0.925rem] leading-6 text-slate-600">
                        {s.hint}
                      </span>
                    </span>
                  </label>
                );
              })}
            </div>
            <p className="mt-5 text-sm text-slate-500">
              Still unsure?{" "}
              <a
                className="font-semibold text-primary underline-offset-4 hover:underline"
                href={`mailto:${contact.email}?subject=${encodeURIComponent("Help choosing a starting course")}`}
              >
                Ask an advisor
              </a>
            </p>
          </fieldset>

          {/* Recommendation */}
          <div
            aria-live="polite"
            className="animate-in fade-in duration-300 lg:col-span-7"
            key={value}
          >
            <p className="text-sm font-semibold text-slate-500">We’d suggest</p>
            <h3
              className={cn(
                display,
                "mt-1 text-[2rem] font-extrabold tracking-[-0.02em] text-primary",
              )}
            >
              {track.name}
            </h3>
            <p className="mt-3 max-w-[60ch] text-[1.0625rem] leading-8 text-slate-700">
              {situation.recommendation}
            </p>

            <dl className="mt-8 grid gap-8 border-t border-[#EFEBE4] pt-8 sm:grid-cols-2">
              <div>
                <dt className="text-sm font-semibold text-brand-ink">Before you start</dt>
                <dd className="mt-2 text-[0.95rem] leading-7 text-slate-600">
                  {situation.prerequisites}
                </dd>
                <dt className="mt-6 text-sm font-semibold text-brand-ink">Time</dt>
                <dd className="mt-2 text-[0.95rem] leading-7 text-slate-600">
                  4–6 hours a week, at your own pace
                </dd>
              </div>
              <div>
                <dt className="text-sm font-semibold text-brand-ink">Skills you’ll build first</dt>
                <dd>
                  <ul className="mt-2 grid gap-2.5">
                    {situation.firstSkills.map((skill) => (
                      <li
                        className="flex gap-2.5 text-[0.95rem] leading-6 text-slate-700"
                        key={skill}
                      >
                        <Check
                          aria-hidden="true"
                          className="mt-1 size-4 shrink-0 text-verified"
                          strokeWidth={2.5}
                        />
                        {skill}
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
            </dl>

            <div className="mt-8 border-t border-[#EFEBE4] pt-8">
              <p className="text-sm font-semibold text-brand-ink">Everything this course covers</p>
              <p className="mt-2 max-w-[65ch] text-[0.95rem] leading-7 text-slate-600">
                {situation.allTopics.join(" · ")}
              </p>
              {situation.tools.length > 0 ? (
                <ul className="mt-4 flex flex-wrap gap-2">
                  {situation.tools.map((tool) => (
                    <li
                      className="rounded-full bg-[#FAF8F5] px-3 py-1 font-mono text-[0.78rem] text-brand-ink ring-1 ring-[#EFEBE4]"
                      key={tool}
                    >
                      {tool}
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>

            <div className="mt-10 flex flex-wrap gap-3">
              <Link
                className={`inline-flex h-12 items-center gap-2 rounded-full bg-primary px-6 text-[0.95rem] font-semibold text-white hover:bg-primary/90 ${focus}`}
                search={{ track: track.id }}
                to="/enroll"
              >
                Apply for {track.name} <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
              <button
                className={`h-12 cursor-pointer rounded-full border border-[#E7E2D9] px-6 text-[0.95rem] font-semibold text-brand-ink hover:bg-[#FAF8F5] ${focus}`}
                onClick={onSeeTuition}
                type="button"
              >
                See the tuition
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
