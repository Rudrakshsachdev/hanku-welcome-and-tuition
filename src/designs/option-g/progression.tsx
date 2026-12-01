import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Check, LockOpen } from "lucide-react";

import { courseTracks, sectionIds } from "@/designs/shared/content";
import { cn } from "@/lib/utils";

import { container, focus, heading, sky } from "./chrome";
import { stages, stageStyles, toolkit } from "./data";

export function ProgressionG({
  stage,
  onStage,
}: {
  stage: 1 | 2 | 3;
  onStage: (n: 1 | 2 | 3) => void;
}) {
  const current = stages.find((s) => s.n === stage) ?? stages[0]!;
  const track = courseTracks.find((t) => t.id === current.track) ?? courseTracks[0]!;
  const style = stageStyles[current.n];
  const owned = toolkit.filter((t) => t.stage <= current.n).length;

  return (
    <section className={`${sky} border-y border-slate-200 py-20 sm:py-24`} id={sectionIds.courses}>
      <div className={container}>
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-primary">Your progression map</p>
          <h2 className={cn(heading, "mt-2 text-[2rem] leading-tight sm:text-[2.5rem]")}>
            Three stages, from first concepts to job-ready ML
          </h2>
          <p className="mt-3 text-base leading-7 text-slate-600">
            Click a stage to see exactly what you’ll study, the tools you’ll use, and what finishing
            it unlocks.
          </p>
        </div>

        {/* Stepper */}
        <ol aria-label="Stages" className="relative mt-12 grid grid-cols-3 gap-2" role="tablist">
          <span
            aria-hidden="true"
            className="absolute top-5 right-[16.6%] left-[16.6%] h-0.5 bg-slate-200"
          />
          <span
            aria-hidden="true"
            className="absolute top-5 left-[16.6%] h-0.5 bg-gradient-to-r from-brand-blue to-brand-purple transition-all duration-500"
            style={{ width: `${((current.n - 1) / 2) * 66.8}%` }}
          />
          {stages.map((s) => {
            const t = courseTracks.find((c) => c.id === s.track);
            const active = s.n === current.n;
            const done = s.n < current.n;
            return (
              <li className="relative flex justify-center" key={s.n} role="presentation">
                <button
                  aria-controls="stage-panel"
                  aria-selected={active}
                  className={cn(
                    "group flex cursor-pointer flex-col items-center gap-3 text-center",
                    focus,
                  )}
                  onClick={() => onStage(s.n)}
                  role="tab"
                  type="button"
                >
                  <span
                    className={cn(
                      "relative grid size-10 place-items-center rounded-full text-sm font-semibold ring-4 ring-[#F4F7FB] transition-colors",
                      active || done
                        ? `${stageStyles[s.n].dot} text-white`
                        : "bg-white text-slate-500 ring-offset-0",
                      !active && !done && "border border-slate-300",
                    )}
                  >
                    {done ? <Check aria-hidden="true" className="size-4" strokeWidth={3} /> : s.n}
                  </span>
                  <span>
                    <span className="block text-xs text-slate-500">Stage {s.n}</span>
                    <span
                      className={cn(
                        "block text-sm font-medium sm:text-[0.95rem]",
                        active ? "text-brand-ink" : "text-slate-600 group-hover:text-brand-ink",
                      )}
                    >
                      {t?.name}
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
        </ol>

        {/* Stage panel */}
        <div
          className="mt-10 grid animate-in gap-10 rounded-2xl border border-slate-200 bg-white p-6 duration-300 fade-in sm:p-10 lg:grid-cols-12"
          id="stage-panel"
          key={current.n}
          role="tabpanel"
        >
          <div className="lg:col-span-7">
            <p className={cn("text-sm font-medium", style.text)}>
              Stage {current.n} · {track.stage}
            </p>
            <h3 className={cn(heading, "mt-1 text-[1.75rem]")}>{track.name}</h3>
            <p className="mt-3 text-[0.975rem] leading-7 text-slate-600">{current.forWho}</p>
            <p className="mt-1 text-sm text-slate-500">
              Prerequisite: {track.prerequisite} · 4–6 hrs/week
            </p>

            <h4 className="mt-8 text-sm font-medium text-brand-ink">What you’ll study</h4>
            <ol className="mt-3 grid gap-x-8 gap-y-2.5 sm:grid-cols-2">
              {current.topics.map((topic, i) => (
                <li className="flex gap-3 text-[0.95rem] leading-6 text-slate-700" key={topic}>
                  <span className="w-5 shrink-0 font-mono text-xs leading-6 text-slate-400">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {topic}
                </li>
              ))}
            </ol>

            <h4 className="mt-8 text-sm font-medium text-brand-ink">What you’ll practise</h4>
            <p className="mt-2 text-[0.95rem] leading-7 text-slate-600">{current.practise}</p>
          </div>

          <div className="lg:col-span-5 lg:border-l lg:border-slate-100 lg:pl-10">
            <h4 className="text-sm font-medium text-brand-ink">Tools you’ll use</h4>
            {current.tools.length > 0 ? (
              <ul className="mt-3 flex flex-wrap gap-2">
                {current.tools.map((tool) => (
                  <li
                    className={cn(
                      "rounded-md px-2.5 py-1 font-mono text-[0.8rem] text-brand-ink",
                      style.soft,
                    )}
                    key={tool}
                  >
                    {tool}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-2 text-[0.95rem] leading-7 text-slate-600">
                No software needed. This stage is concepts, cases, and writing.
              </p>
            )}

            <h4 className="mt-8 text-sm font-medium text-brand-ink">
              Finishing this stage unlocks
            </h4>
            <ul className="mt-3 grid gap-3">
              {current.unlocks.map((u) => (
                <li className="flex gap-3 text-[0.95rem] leading-6 text-slate-700" key={u}>
                  <LockOpen
                    aria-hidden="true"
                    className={cn(
                      "mt-0.5 size-4 shrink-0",
                      current.n === 3 ? "text-verified" : style.text,
                    )}
                  />
                  {u}
                </li>
              ))}
            </ul>

            <Link
              className={`mt-8 inline-flex h-11 items-center gap-2 rounded-lg bg-primary px-5 text-sm font-medium text-white hover:bg-primary/90 ${focus}`}
              search={{ track: track.id }}
              to="/enroll"
            >
              Enroll in Stage {current.n} <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          </div>

          <div className="flex items-center justify-between border-t border-slate-100 pt-6 lg:col-span-12">
            <button
              className={`inline-flex cursor-pointer items-center gap-1.5 text-sm text-slate-600 hover:text-brand-ink disabled:cursor-default disabled:opacity-30 ${focus}`}
              disabled={current.n === 1}
              onClick={() => onStage((current.n - 1) as 1 | 2)}
              type="button"
            >
              <ArrowLeft aria-hidden="true" className="size-4" /> Previous stage
            </button>
            <button
              className={`inline-flex cursor-pointer items-center gap-1.5 text-sm font-medium text-primary hover:underline disabled:cursor-default disabled:opacity-30 ${focus}`}
              disabled={current.n === 3}
              onClick={() => onStage((current.n + 1) as 2 | 3)}
              type="button"
            >
              Next stage <ArrowRight aria-hidden="true" className="size-4" />
            </button>
          </div>
        </div>

        {/* Cumulative toolkit */}
        <div className="mt-8">
          <p className="text-sm text-slate-600">
            Your toolkit after Stage {current.n}:{" "}
            <span className="font-medium text-brand-ink">
              {owned} of {toolkit.length} tools
            </span>
          </p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {toolkit.map(({ tool, stage: introducedIn }) => {
              const has = introducedIn <= current.n;
              return (
                <li
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-xs transition-colors duration-300",
                    has
                      ? "border-slate-200 bg-white text-brand-ink"
                      : "border-dashed border-slate-300 text-slate-400",
                  )}
                  key={tool}
                >
                  <span
                    className={cn(
                      "size-1.5 rounded-full",
                      has ? stageStyles[introducedIn].dot : "bg-slate-300",
                    )}
                  />
                  {tool}
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
