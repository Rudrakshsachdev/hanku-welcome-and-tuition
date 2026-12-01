import type { ReactNode } from "react";
import * as TabsPrimitive from "@radix-ui/react-tabs";
import {
  BadgeCheck,
  BookOpen,
  ClipboardCheck,
  FlaskConical,
  MessageSquareText,
  Radio,
  type LucideIcon,
} from "lucide-react";

import { cn } from "@/lib/utils";

import { container, display } from "./chrome";

type Day = {
  id: string;
  day: string;
  kind: string;
  minutes: number;
  icon: LucideIcon;
  tone: string;
  title: string;
  body: string;
  tools: string[];
  transcript: string;
  artifact: ReactNode;
};

const week: Day[] = [
  {
    id: "mon",
    day: "Mon",
    kind: "Self-paced lesson",
    minutes: 60,
    icon: BookOpen,
    tone: "bg-[#E4EEF9] text-[#1C5F99]",
    title: "Write functions that are easy to test",
    body: "Short readings and code-alongs at your own pace. Each lesson ends with a small exercise that feeds into the week’s lab.",
    tools: ["Python"],
    transcript: "Lesson progress only. Nothing is graded yet.",
    artifact: (
      <ul className="grid gap-2 text-sm">
        {[
          "Pure functions and side effects",
          "Edge cases: empty, None, NaN",
          "Exercise: mean()",
        ].map((item, i) => (
          <li className="flex items-center gap-2.5" key={item}>
            <span
              className={cn(
                "grid size-4 place-items-center rounded-full border",
                i < 2 ? "border-primary bg-primary text-white" : "border-brand-ink/25",
              )}
            >
              {i < 2 ? <BadgeCheck className="size-3" /> : null}
            </span>
            <span className={i < 2 ? "text-brand-ink/60 line-through" : "text-brand-ink"}>
              {item}
            </span>
          </li>
        ))}
      </ul>
    ),
  },
  {
    id: "tue",
    day: "Tue",
    kind: "Hands-on lab",
    minutes: 45,
    icon: FlaskConical,
    tone: "bg-[#E7E8F8] text-primary",
    title: "Linux lab: users, permissions, and logs",
    body: "Work on a real Linux machine. Set up your environment with uv, fix permissions, and read service logs to find a bug.",
    tools: ["Linux", "uv"],
    transcript: "Lab completion is recorded toward the Linux sign-off.",
    artifact: (
      <div className="text-sm">
        <p className="font-semibold text-brand-ink">Lab worksheet · Week 3</p>
        <ol className="mt-3 grid gap-2.5">
          {[
            ["Create a Python environment with uv", true],
            ["Give the lab user access to the app folder", true],
            ["Read today’s service log and find the error", false],
            ["Write two sentences on what caused it", false],
          ].map(([step, done], i) => (
            <li className="flex items-start gap-3" key={String(step)}>
              <span
                className={cn(
                  "grid size-6 shrink-0 place-items-center rounded-full text-xs font-bold",
                  done ? "bg-primary text-white" : "bg-[#F1ECE3] text-brand-ink/60",
                )}
              >
                {i + 1}
              </span>
              <span className={done ? "text-brand-ink/55" : "text-brand-ink"}>{step}</span>
            </li>
          ))}
        </ol>
      </div>
    ),
  },
  {
    id: "wed",
    day: "Wed",
    kind: "Live session",
    minutes: 60,
    icon: Radio,
    tone: "bg-[#EFE5F7] text-brand-purple",
    title: "Instructor walk-through and Q&A",
    body: "An instructor works through the week’s problem, explains the trade-offs, and answers questions. Recorded if you can’t attend.",
    tools: ["Python", "Git"],
    transcript: "Attendance isn’t graded. The work you submit is.",
    artifact: (
      <div className="flex items-start gap-3 text-sm">
        <span className="grid size-9 shrink-0 place-items-center rounded-full bg-[#EFE5F7] text-brand-purple">
          <Radio className="size-4" />
        </span>
        <div>
          <p className="font-semibold text-brand-ink">Wednesday session · 60 min</p>
          <p className="mt-0.5 text-brand-ink/65">
            Agenda: testable design, a pytest fixture, branching for your PR.
          </p>
        </div>
      </div>
    ),
  },
  {
    id: "thu",
    day: "Thu",
    kind: "Instructor review",
    minutes: 45,
    icon: MessageSquareText,
    tone: "bg-[#E9E8EF] text-brand-ink",
    title: "Submit your work, get line-by-line feedback",
    body: "Submit through Git. Your tests run automatically, then an instructor reads your solution and scores it against a clear rubric.",
    tools: ["Git", "pytest"],
    transcript: "Reviewed submissions count toward the Git and pytest sign-offs.",
    artifact: (
      <div className="text-sm">
        <div className="flex items-center justify-between gap-3">
          <p className="font-semibold text-brand-ink">Instructor feedback · Assignment 4</p>
          <span className="rounded-full bg-verified/10 px-2 py-0.5 text-xs font-semibold text-verified">
            12 tests passing
          </span>
        </div>
        <dl className="mt-3 grid gap-2">
          {[
            ["Correctness", 4],
            ["Tests & edge cases", 3],
            ["Readability", 4],
          ].map(([criterion, score]) => (
            <div className="flex items-center gap-3" key={String(criterion)}>
              <dt className="w-36 shrink-0 text-brand-ink/70">{criterion}</dt>
              <dd className="flex gap-1" aria-label={`${score} of 4`}>
                {[1, 2, 3, 4].map((n) => (
                  <span
                    className={cn(
                      "h-1.5 w-7 rounded-full",
                      n <= Number(score) ? "bg-primary" : "bg-[#EFEAE1]",
                    )}
                    key={n}
                  />
                ))}
              </dd>
            </div>
          ))}
        </dl>
        <p className="mt-4 flex gap-2 rounded-xl bg-[#F7F4EE] px-3 py-2.5 leading-6 text-brand-ink/75">
          <MessageSquareText className="mt-1 size-3.5 shrink-0 text-primary" />
          “Good fix for the empty list. Add a test for missing values, then resubmit.”
        </p>
      </div>
    ),
  },
  {
    id: "fri",
    day: "Fri",
    kind: "Milestone assessment",
    minutes: 60,
    icon: ClipboardCheck,
    tone: "bg-[#E3F1E7] text-verified",
    title: "Milestone: practical graded against hidden tests",
    body: "A timed practical checked against tests you haven’t seen, then reviewed by an instructor. Pass it and the tool is signed off.",
    tools: ["pytest", "Linux"],
    transcript: "Grade and tool sign-off are added to your verified transcript.",
    artifact: (
      <div className="flex items-center justify-between gap-4 rounded-lg border border-verified/25 bg-verified/5 px-4 py-3">
        <div>
          <p className="text-sm font-semibold text-brand-ink">Milestone 3 · Engineering practice</p>
          <p className="font-mono text-xs text-brand-ink/60">24 / 24 hidden tests passed</p>
        </div>
        <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-verified">
          <BadgeCheck className="size-4" /> Signed off
        </span>
      </div>
    ),
  },
];

const totalMinutes = week.reduce((sum, d) => sum + d.minutes, 0);

export function WeekD({ id }: { id: string }) {
  return (
    <section className="border-y border-[#ECE7DE] bg-white py-20 sm:py-24" id={id}>
      <div className={container}>
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-sm font-semibold text-brand-purple">A week inside Hanku</p>
            <h2
              className={cn(
                display,
                "mt-2 text-[2.2rem] font-extrabold leading-tight tracking-[-0.03em] text-brand-ink sm:text-[2.75rem]",
              )}
            >
              Lessons, a lab, a live session, a review, a milestone.
            </h2>
          </div>
          <p className="text-[1.0625rem] leading-8 text-brand-ink/70 lg:col-span-5">
            Pick a day to see what you’d actually do. This sample week is from Foundations for AI;
            the rhythm is the same in every track.
          </p>
        </div>

        <TabsPrimitive.Root
          className="mt-12 grid gap-6 lg:grid-cols-12"
          defaultValue="thu"
          orientation="vertical"
        >
          <div className="lg:col-span-4">
            <TabsPrimitive.List aria-label="Days of the week" className="grid gap-2">
              {week.map((d) => {
                const Icon = d.icon;
                return (
                  <TabsPrimitive.Trigger
                    className={cn(
                      "group flex cursor-pointer items-center gap-4 rounded-2xl border border-transparent px-4 py-3 text-left transition-colors",
                      "hover:bg-[#FBF9F5] data-[state=active]:border-[#E6E0D5] data-[state=active]:bg-[#FBF9F5]",
                      "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
                    )}
                    key={d.id}
                    value={d.id}
                  >
                    <span
                      className={cn(
                        display,
                        "w-9 text-sm font-bold text-brand-ink/45 group-data-[state=active]:text-brand-ink",
                      )}
                    >
                      {d.day}
                    </span>
                    <span
                      className={cn("grid size-9 shrink-0 place-items-center rounded-xl", d.tone)}
                    >
                      <Icon aria-hidden="true" className="size-4" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-semibold text-brand-ink">{d.kind}</span>
                      <span className="block text-xs text-brand-ink/55">{d.minutes} min</span>
                    </span>
                    <span
                      aria-hidden="true"
                      className="hidden h-1.5 w-16 overflow-hidden rounded-full bg-[#F1ECE3] sm:block"
                    >
                      <span
                        className="block h-full rounded-full bg-brand-ink/25 group-data-[state=active]:bg-primary"
                        style={{ width: `${(d.minutes / 60) * 100}%` }}
                      />
                    </span>
                  </TabsPrimitive.Trigger>
                );
              })}
            </TabsPrimitive.List>
            <p className="mt-3 px-4 text-xs leading-5 text-brand-ink/55">
              {(totalMinutes / 60).toFixed(1)} hours this week, inside the 4–6 hour guide. Sample
              schedule; your course sets the exact days.
            </p>
          </div>

          {week.map((d) => (
            <TabsPrimitive.Content
              className="rounded-[1.75rem] border border-[#E6E0D5] bg-[#FBF9F5] p-6 focus-visible:outline-2 focus-visible:outline-primary sm:p-8 lg:col-span-8"
              key={d.id}
              value={d.id}
            >
              <span
                className={cn("inline-flex rounded-full px-3 py-1 text-xs font-semibold", d.tone)}
              >
                {d.day} · {d.kind} · {d.minutes} min
              </span>
              <h3 className={cn(display, "mt-4 text-2xl font-bold text-brand-ink")}>{d.title}</h3>
              <p className="mt-3 max-w-xl text-[0.95rem] leading-7 text-brand-ink/70">{d.body}</p>
              <div className="mt-5 flex flex-wrap gap-1.5">
                {d.tools.map((tool) => (
                  <span
                    className="rounded-lg border border-[#E3DDD2] bg-white px-2 py-1 font-mono text-[0.72rem] text-brand-ink/75"
                    key={tool}
                  >
                    {tool}
                  </span>
                ))}
              </div>
              <div className="mt-6 rounded-2xl bg-white p-4 shadow-[0_1px_0_rgba(34,31,71,0.06)] sm:p-5">
                {d.artifact}
              </div>
              <p className="mt-5 flex items-start gap-2 text-sm text-brand-ink/70">
                <BadgeCheck aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-verified" />
                <span>
                  <span className="font-semibold text-brand-ink">On your transcript:</span>{" "}
                  {d.transcript}
                </span>
              </p>
            </TabsPrimitive.Content>
          ))}
        </TabsPrimitive.Root>
      </div>
    </section>
  );
}
