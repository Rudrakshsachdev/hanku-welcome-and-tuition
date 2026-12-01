import { Fragment, useState } from "react";
import { ChevronRight, CircleCheck, CircleDashed } from "lucide-react";

import {
  courseTracks,
  learnerValueProps,
  sampleAssessments,
  sectionIds,
  type TrackId,
} from "@/designs/shared/content";
import { cn } from "@/lib/utils";

import { frame, pad } from "./chrome";

type Filter = "all" | TrackId;

export function AssessmentsB() {
  const [filter, setFilter] = useState<Filter>("all");
  const [openRow, setOpenRow] = useState<string | null>("fd-2");

  const rows = sampleAssessments.filter((row) => filter === "all" || row.track === filter);
  const verifiedCount = rows.filter((row) => row.status === "verified").length;

  return (
    <section className="border-b border-slate-200" id={sectionIds.learners}>
      <div className={frame}>
        <div className={cn(pad, "py-14")}>
          <p className="font-mono text-xs text-primary">/for-job-seekers</p>
          <h2 className="mt-3 max-w-2xl text-3xl font-semibold tracking-[-0.03em] text-slate-950 sm:text-4xl">
            Your transcript is the résumé.
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600">
            Every row is an assessed piece of work: what it was, which tool it exercised, and how it
            was graded. Hiring partners see the same view.
          </p>
        </div>

        <ul className="grid border-t border-slate-200 md:grid-cols-3">
          {learnerValueProps.map((prop, i) => (
            <li
              className={cn(
                pad,
                "border-b border-slate-200 py-6 md:border-b-0",
                i < 2 && "md:border-r",
              )}
              key={prop.title}
            >
              <p className="font-mono text-[0.7rem] text-slate-400">0{i + 1}</p>
              <h3 className="mt-2 text-[0.95rem] font-semibold text-slate-950">{prop.title}</h3>
              <p className="mt-1.5 text-sm leading-6 text-slate-600">{prop.body}</p>
            </li>
          ))}
        </ul>

        {/* Interactive preview */}
        <div className="border-t border-slate-200 bg-slate-50/60">
          <div className={cn(pad, "flex flex-wrap items-center justify-between gap-3 py-4")}>
            <div className="flex items-center gap-2.5">
              <span className="rounded border border-slate-200 bg-white px-1.5 py-0.5 font-mono text-[0.65rem] uppercase tracking-wider text-slate-500">
                Sample
              </span>
              <h3 className="text-sm font-semibold text-slate-900">Verified skills preview</h3>
            </div>
            <div
              aria-label="Filter by track"
              className="flex flex-wrap gap-1 rounded-lg border border-slate-200 bg-white p-0.5"
              role="radiogroup"
            >
              {([["all", "All"], ...courseTracks.map((t) => [t.id, t.name] as const)] as const).map(
                ([value, label]) => (
                  <button
                    aria-checked={filter === value}
                    className={cn(
                      "h-7 cursor-pointer rounded-md px-2.5 text-xs font-medium transition-colors",
                      filter === value
                        ? "bg-slate-900 text-white"
                        : "text-slate-600 hover:bg-slate-100",
                    )}
                    key={value}
                    onClick={() => setFilter(value)}
                    role="radio"
                    type="button"
                  >
                    {label}
                  </button>
                ),
              )}
            </div>
          </div>

          <div className="overflow-x-auto border-t border-slate-200 bg-white">
            <table className="w-full min-w-[44rem] text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-left font-mono text-[0.65rem] uppercase tracking-wider text-slate-500">
                  <th className="w-10 py-2.5 pl-5 sm:pl-8" />
                  <th className="px-3 py-2.5 font-medium">Module</th>
                  <th className="px-3 py-2.5 font-medium">Tool</th>
                  <th className="px-3 py-2.5 font-medium">Assessment</th>
                  <th className="px-3 py-2.5 font-medium">Result</th>
                  <th className="py-2.5 pr-5 text-right font-medium sm:pr-8">Status</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => {
                  const open = openRow === row.id;
                  return (
                    <Fragment key={row.id}>
                      <tr
                        className={cn(
                          "cursor-pointer border-b border-slate-100 transition-colors hover:bg-slate-50",
                          open && "bg-slate-50",
                        )}
                        onClick={() => setOpenRow(open ? null : row.id)}
                      >
                        <td className="py-3 pl-5 sm:pl-8">
                          <button
                            aria-expanded={open}
                            aria-label={`${open ? "Hide" : "Show"} details for ${row.module}`}
                            className="grid size-5 cursor-pointer place-items-center rounded text-slate-400 hover:text-slate-700"
                            onClick={(e) => {
                              e.stopPropagation();
                              setOpenRow(open ? null : row.id);
                            }}
                            type="button"
                          >
                            <ChevronRight
                              aria-hidden="true"
                              className={cn("size-4 transition-transform", open && "rotate-90")}
                            />
                          </button>
                        </td>
                        <td className="px-3 py-3 text-slate-900">{row.module}</td>
                        <td className="px-3 py-3 font-mono text-[0.8rem] text-slate-700">
                          {row.tool}
                        </td>
                        <td className="px-3 py-3 text-slate-600">{row.assessment}</td>
                        <td className="px-3 py-3 font-mono text-[0.8rem] text-slate-900">
                          {row.result}
                        </td>
                        <td className="py-3 pr-5 text-right sm:pr-8">
                          {row.status === "verified" ? (
                            <span className="inline-flex items-center gap-1 rounded-full border border-verified/25 bg-verified/5 px-2 py-0.5 text-xs font-medium text-verified">
                              <CircleCheck aria-hidden="true" className="size-3.5" /> Verified
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 rounded-full border border-slate-200 px-2 py-0.5 text-xs font-medium text-slate-500">
                              <CircleDashed aria-hidden="true" className="size-3.5" /> In review
                            </span>
                          )}
                        </td>
                      </tr>
                      {open ? (
                        <tr className="border-b border-slate-100 bg-slate-50">
                          <td />
                          <td className="px-3 pb-4 text-sm leading-6 text-slate-600" colSpan={5}>
                            {row.detail}
                          </td>
                        </tr>
                      ) : null}
                    </Fragment>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p
            className={cn(
              pad,
              "border-t border-slate-200 bg-white py-3 font-mono text-[0.7rem] text-slate-500",
            )}
          >
            {verifiedCount} of {rows.length} assessments verified · illustrative record, not a real
            learner
          </p>
        </div>
      </div>
    </section>
  );
}
