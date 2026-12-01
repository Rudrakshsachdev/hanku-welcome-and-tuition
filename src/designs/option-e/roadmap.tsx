import { Link } from "@tanstack/react-router";
import { ArrowRight, BadgeCheck, Flag } from "lucide-react";

import { courseTracks, sectionIds, type TrackId } from "@/designs/shared/content";
import { cn } from "@/lib/utils";

import { container, display } from "./chrome";
import { stageColors } from "./theme";
import type { StartingPoint } from "./finder";

/** Milestone reached at the end of each stage. */
const milestones: Record<TrackId, string> = {
  intro: "AI literacy assessed",
  foundations: "Python, Git, Linux & pytest signed off",
  applied: "ML 2+ coursework → employer matching",
};

const startIf: Record<TrackId, string> = {
  intro: "you lead or manage and need to work with AI, not build it.",
  foundations: "you’re new to programming or know only the basics.",
  applied: "you already program and have the math for ML.",
};

export function RoadmapE({ point }: { point: StartingPoint | null }) {
  return (
    <section className="py-20 sm:py-24" id={sectionIds.courses}>
      <div className={container}>
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold text-primary">Curriculum roadmap</p>
          <h2
            className={cn(
              display,
              "mt-3 text-[2.1rem] font-extrabold leading-tight tracking-[-0.03em] text-brand-ink sm:text-[2.6rem]",
            )}
          >
            Three stages. Clear milestones between them.
          </h2>
          <p className="mt-4 text-[1.0625rem] leading-8 text-slate-600">
            Each stage ends with something verified. Enter at the stage that fits you, and every
            milestone you pass goes on your transcript.
          </p>
        </div>

        <div className="relative mt-14">
          {/* desktop rail */}
          <div
            aria-hidden="true"
            className="absolute top-5 right-[16.6%] left-[16.6%] hidden h-1 rounded-full bg-gradient-to-r from-brand-blue via-brand-indigo to-brand-purple opacity-80 lg:block"
          />
          <ol className="grid gap-6 lg:grid-cols-3 lg:gap-5">
            {courseTracks.map((track, i) => {
              const c = stageColors[track.id];
              const isStart = point?.track === track.id;
              const onPath = point?.path.includes(track.id) ?? false;
              return (
                <li className="relative flex flex-col" key={track.id}>
                  {/* node */}
                  <div className="flex items-center gap-3 lg:flex-col lg:gap-0">
                    <span
                      className={cn(
                        display,
                        "relative z-10 grid size-11 place-items-center rounded-full text-base font-extrabold text-white ring-[6px] ring-white",
                        c.solid,
                      )}
                    >
                      {i + 1}
                    </span>
                    <span className="flex h-7 items-center lg:mt-3">
                      {isStart ? (
                        <span className="rounded-full bg-brand-ink px-3 py-1 text-xs font-semibold text-white">
                          You start here
                        </span>
                      ) : null}
                    </span>
                  </div>

                  <article
                    className={cn(
                      "mt-4 flex flex-1 flex-col rounded-3xl border-t-4 bg-white p-6 shadow-[0_1px_0_rgba(15,23,42,0.04)] ring-1 transition-shadow",
                      c.border,
                      isStart
                        ? "shadow-[0_24px_50px_-30px_rgba(72,80,184,0.55)] ring-primary/30"
                        : onPath
                          ? "ring-slate-300"
                          : "ring-slate-200",
                    )}
                  >
                    <p className={cn("text-xs font-bold uppercase tracking-wider", c.text)}>
                      Stage {i + 1} · {track.stage}
                    </p>
                    <h3 className={cn(display, "mt-2 text-xl font-extrabold text-brand-ink")}>
                      {track.name}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-slate-600">{track.overview}</p>

                    <p
                      className={cn(
                        "mt-4 rounded-xl px-3 py-2 text-[0.8rem] leading-5 text-brand-ink",
                        c.soft,
                      )}
                    >
                      <span className="font-semibold">Start here if</span> {startIf[track.id]}
                    </p>

                    <ul className="mt-4 grid gap-1.5 text-sm text-slate-700">
                      {track.topics.map((topic) => (
                        <li className="flex gap-2" key={topic}>
                          <span
                            aria-hidden="true"
                            className={cn("mt-2 size-1.5 shrink-0 rounded-full", c.solid)}
                          />
                          {topic}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-auto pt-5">
                      <p className="flex items-start gap-2 border-t border-slate-100 pt-4 text-[0.8rem] font-semibold text-brand-ink">
                        {track.id === "applied" ? (
                          <Flag
                            aria-hidden="true"
                            className="mt-0.5 size-4 shrink-0 text-verified"
                          />
                        ) : (
                          <BadgeCheck
                            aria-hidden="true"
                            className="mt-0.5 size-4 shrink-0 text-verified"
                          />
                        )}
                        Milestone: {milestones[track.id]}
                      </p>
                      <Link
                        className={cn(
                          "mt-3 inline-flex items-center gap-1 text-sm font-semibold",
                          c.text,
                        )}
                        search={{ track: track.id }}
                        to="/enroll"
                      >
                        Apply for stage {i + 1}{" "}
                        <ArrowRight aria-hidden="true" className="size-3.5" />
                      </Link>
                    </div>
                  </article>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
