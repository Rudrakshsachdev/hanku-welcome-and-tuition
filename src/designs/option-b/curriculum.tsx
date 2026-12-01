import { Link } from "@tanstack/react-router";
import { ArrowRight, CircleCheck } from "lucide-react";
import * as TabsPrimitive from "@radix-ui/react-tabs";

import { courseTracks, sectionIds } from "@/designs/shared/content";
import { cn } from "@/lib/utils";

import { frame, pad } from "./chrome";

const toolNotes: Record<string, string> = {
  Python: "Core language for every assignment",
  Linux: "Shell, users, services, and logs",
  Git: "Branches, rebases, reviewed pull requests",
  uv: "Environments and dependency management",
  pytest: "Unit tests graded on each submission",
  pylint: "Static analysis on submitted code",
  black: "Formatting enforced on every commit",
  NumPy: "Vectorised numerical computing",
  PyTorch: "Neural networks, DQN, transformers",
  "Scikit-learn": "Classical ML baselines and evaluation",
};

/** Tools called out in the matrix under the tabs, in display order. */
const matrixTools = ["Python", "PyTorch", "pytest", "Linux", "Git", "NumPy"];

export function CurriculumB() {
  return (
    <section className="border-b border-slate-200" id={sectionIds.courses}>
      <div className={frame}>
        <div className={cn(pad, "border-b border-slate-200 py-14")}>
          <p className="font-mono text-xs text-primary">/curriculum</p>
          <h2 className="mt-3 max-w-2xl text-3xl font-semibold tracking-[-0.03em] text-slate-950 sm:text-4xl">
            Three tracks. Real tooling from the first module.
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600">
            Pick a track to see what’s covered, who it’s for, and exactly which tools you’ll be
            signed off on.
          </p>
        </div>

        <TabsPrimitive.Root defaultValue="foundations">
          <TabsPrimitive.List
            aria-label="Curriculum tracks"
            className="grid border-b border-slate-200 sm:grid-cols-3"
          >
            {courseTracks.map((track) => (
              <TabsPrimitive.Trigger
                className={cn(
                  "group relative cursor-pointer border-b border-slate-200 px-5 py-4 text-left transition-colors last:border-b-0 sm:border-r sm:border-b-0 sm:px-8 sm:last:border-r-0",
                  "hover:bg-slate-50 data-[state=active]:bg-white",
                  "focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary",
                )}
                key={track.id}
                value={track.id}
              >
                <span className="absolute inset-x-0 top-0 h-0.5 bg-primary opacity-0 transition-opacity group-data-[state=active]:opacity-100" />
                <span className="block font-mono text-[0.7rem] text-slate-400 group-data-[state=active]:text-primary">
                  {track.code} · {track.stage}
                </span>
                <span className="mt-1 block text-[0.95rem] font-medium text-slate-600 group-data-[state=active]:text-slate-950">
                  {track.name}
                </span>
              </TabsPrimitive.Trigger>
            ))}
          </TabsPrimitive.List>

          {courseTracks.map((track) => (
            <TabsPrimitive.Content
              className="grid focus-visible:outline-none lg:grid-cols-12"
              key={track.id}
              value={track.id}
            >
              <div className={cn(pad, "py-10 lg:col-span-7 lg:border-r lg:border-slate-200")}>
                <p className="max-w-xl text-[1.0625rem] leading-8 text-slate-700">
                  {track.overview}
                </p>

                <dl className="mt-8 grid border border-slate-200 text-sm sm:grid-cols-2">
                  <div className="border-b border-slate-200 p-4 sm:border-r sm:border-b-0">
                    <dt className="font-mono text-[0.65rem] uppercase tracking-wider text-slate-400">
                      For
                    </dt>
                    <dd className="mt-1 text-slate-800">{track.audience}</dd>
                  </div>
                  <div className="p-4">
                    <dt className="font-mono text-[0.65rem] uppercase tracking-wider text-slate-400">
                      Prerequisite
                    </dt>
                    <dd className="mt-1 text-slate-800">{track.prerequisite}</dd>
                  </div>
                </dl>

                <ol className="mt-8 divide-y divide-slate-200 border-y border-slate-200">
                  {track.topics.map((topic, i) => (
                    <li className="flex items-baseline gap-4 py-3.5" key={topic}>
                      <span className="w-8 shrink-0 font-mono text-xs text-slate-400">
                        M{i + 1}
                      </span>
                      <span className="text-[0.95rem] text-slate-800">{topic}</span>
                    </li>
                  ))}
                </ol>

                <Link
                  className="mt-8 inline-flex h-9 items-center gap-2 rounded-md bg-primary px-3.5 text-sm font-medium text-white hover:bg-primary/90"
                  search={{ track: track.id }}
                  to="/enroll"
                >
                  Apply for {track.name} <ArrowRight aria-hidden="true" className="size-4" />
                </Link>
              </div>

              <div className="bg-slate-50/60 lg:col-span-5">
                <p
                  className={cn(
                    pad,
                    "border-y border-slate-200 py-3 font-mono text-[0.7rem] uppercase tracking-wider text-slate-500 lg:border-t-0",
                  )}
                >
                  Tooling · signed off in this track
                </p>
                {track.tools.length > 0 ? (
                  <ul>
                    {track.tools.map((tool) => (
                      <li
                        className={cn(
                          pad,
                          "flex items-center justify-between gap-4 border-b border-slate-200 py-3",
                        )}
                        key={tool}
                      >
                        <span>
                          <span className="block font-mono text-sm text-slate-900">{tool}</span>
                          <span className="block text-xs text-slate-500">{toolNotes[tool]}</span>
                        </span>
                        <CircleCheck
                          aria-label="Signed off"
                          className="size-4 shrink-0 text-verified"
                        />
                      </li>
                    ))}
                  </ul>
                ) : (
                  <div className={cn(pad, "py-8 text-sm leading-6 text-slate-600")}>
                    <p className="font-medium text-slate-900">No tooling required.</p>
                    <p className="mt-1">
                      Intro to AI is concepts, case studies, and workflow design. It’s built for
                      leaders and specialists who need to work alongside AI, not write it.
                    </p>
                  </div>
                )}
              </div>
            </TabsPrimitive.Content>
          ))}
        </TabsPrimitive.Root>

        <ToolMatrix />
      </div>
    </section>
  );
}

function ToolMatrix() {
  return (
    <div className="border-t border-slate-200">
      <div className={cn(pad, "flex flex-wrap items-baseline justify-between gap-2 py-5")}>
        <h3 className="text-base font-semibold text-slate-950">Where each tool is assessed</h3>
        <p className="font-mono text-xs text-slate-500">✓ = signed off on your transcript</p>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[34rem] border-t border-slate-200 text-sm">
          <thead>
            <tr className="text-left">
              <th
                className={cn(
                  pad,
                  "w-1/4 py-3 font-mono text-[0.7rem] font-medium uppercase tracking-wider text-slate-400",
                )}
              >
                Tool
              </th>
              {courseTracks.map((track) => (
                <th
                  className="border-l border-slate-200 px-4 py-3 text-[0.8rem] font-medium text-slate-600"
                  key={track.id}
                  scope="col"
                >
                  {track.name}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {matrixTools.map((tool) => (
              <tr className="border-t border-slate-200" key={tool}>
                <th
                  className={cn(
                    pad,
                    "py-3 text-left font-mono text-[0.85rem] font-normal text-slate-900",
                  )}
                  scope="row"
                >
                  {tool}
                </th>
                {courseTracks.map((track) => (
                  <td className="border-l border-slate-200 px-4 py-3" key={track.id}>
                    {track.tools.includes(tool) ? (
                      <CircleCheck aria-label="Assessed" className="size-4 text-verified" />
                    ) : (
                      <span aria-label="Not assessed" className="text-slate-300">
                        —
                      </span>
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
