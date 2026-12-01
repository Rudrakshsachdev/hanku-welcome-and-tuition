import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, CircleCheck, CircleDashed, GraduationCap, Building2 } from "lucide-react";

import { sectionIds } from "@/designs/shared/content";
import { cn } from "@/lib/utils";

import { frame, pad } from "./chrome";

type Audience = "learners" | "partners";

const copy = {
  learners: {
    title: "Write real code. Get a transcript that proves it.",
    body: "Three tracks take you from AI literacy to PyTorch. Every assignment is graded, every tool sign-off is recorded, and hiring partners read that record directly.",
    meta: "4–6 hrs/week · self-paced + instructor review",
  },
  partners: {
    title: "Hire ML engineers from graded work, not résumés.",
    body: "Meet candidates who have completed Machine Learning 2+ coursework. Inspect their assessments and test results, then make an offer directly. Zero finder’s fees.",
    meta: "$0 finder’s fee · direct offers · ML 2+ candidates",
  },
} as const;

export function HeroB() {
  const [audience, setAudience] = useState<Audience>("learners");
  const c = copy[audience];

  return (
    <section className="border-b border-slate-200" id="top">
      <div className={cn(frame, "relative overflow-hidden")}>
        {/* faint grid behind the hero copy */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[28rem] [background-image:linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] [background-size:48px_48px] [mask-image:linear-gradient(to_bottom,black,transparent)] opacity-60"
        />

        <div className={cn(pad, "relative pt-14 pb-12 text-center sm:pt-20")}>
          <div
            aria-label="Choose your path"
            className="mx-auto inline-flex rounded-lg border border-slate-200 bg-white p-1 shadow-xs"
            role="tablist"
          >
            {(
              [
                ["learners", "For Learners", GraduationCap],
                ["partners", "For Hiring Partners", Building2],
              ] as const
            ).map(([value, label, Icon]) => (
              <button
                aria-controls="hero-b-panel"
                aria-selected={audience === value}
                className={cn(
                  "inline-flex h-8 cursor-pointer items-center gap-2 rounded-md px-3 text-sm font-medium transition-colors",
                  audience === value
                    ? "bg-slate-900 text-white"
                    : "text-slate-600 hover:text-slate-900",
                )}
                key={value}
                onClick={() => setAudience(value)}
                role="tab"
                type="button"
              >
                <Icon aria-hidden="true" className="size-3.5" />
                {label}
              </button>
            ))}
          </div>

          <h1 className="mx-auto mt-8 max-w-3xl text-[2.35rem] font-semibold leading-[1.08] tracking-[-0.035em] text-slate-950 sm:text-[3.4rem]">
            {c.title}
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-[1.0625rem] leading-7 text-slate-600">
            {c.body}
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            {audience === "learners" ? (
              <>
                <a
                  className="inline-flex h-10 items-center gap-2 rounded-md bg-primary px-4 text-sm font-medium text-white hover:bg-primary/90"
                  href={`#${sectionIds.courses}`}
                >
                  Explore Courses <ArrowRight aria-hidden="true" className="size-4" />
                </a>
                <a
                  className="inline-flex h-10 items-center rounded-md border border-slate-200 bg-white px-4 text-sm font-medium text-slate-800 hover:border-slate-300"
                  href={`#${sectionIds.learners}`}
                >
                  See a sample transcript
                </a>
              </>
            ) : (
              <>
                <Link
                  className="inline-flex h-10 items-center gap-2 rounded-md bg-primary px-4 text-sm font-medium text-white hover:bg-primary/90"
                  hash="request-candidates"
                  to="/hiring-partners"
                >
                  Request candidates <ArrowRight aria-hidden="true" className="size-4" />
                </Link>
                <a
                  className="inline-flex h-10 items-center rounded-md border border-slate-200 bg-white px-4 text-sm font-medium text-slate-800 hover:border-slate-300"
                  href={`#${sectionIds.hiring}`}
                >
                  How hiring works
                </a>
              </>
            )}
          </div>
          <p className="mt-5 font-mono text-xs text-slate-500">{c.meta}</p>
        </div>

        <div className={cn(pad, "relative pb-14")} id="hero-b-panel" role="tabpanel">
          <div className="mx-auto max-w-5xl overflow-hidden rounded-xl border border-slate-200 bg-white shadow-[0_30px_60px_-30px_rgba(15,23,42,0.25)]">
            {audience === "learners" ? <LearnerPanel /> : <PartnerPanel />}
          </div>
        </div>
      </div>
    </section>
  );
}

function WindowBar({ tabs, active }: { tabs: string[]; active: number }) {
  return (
    <div className="flex items-center gap-4 border-b border-slate-200 bg-slate-50 px-3">
      <div aria-hidden="true" className="flex gap-1.5">
        <span className="size-2.5 rounded-full bg-slate-300" />
        <span className="size-2.5 rounded-full bg-slate-300" />
        <span className="size-2.5 rounded-full bg-slate-300" />
      </div>
      <div className="flex overflow-hidden">
        {tabs.map((tab, i) => (
          <span
            className={cn(
              "border-x border-transparent px-3 py-2 font-mono text-[0.7rem] whitespace-nowrap",
              i === active ? "-mb-px border-slate-200 bg-white text-slate-900" : "text-slate-500",
            )}
            key={tab}
          >
            {tab}
          </span>
        ))}
      </div>
    </div>
  );
}

function LearnerPanel() {
  return (
    <div aria-label="Example assignment and test run" role="img">
      <WindowBar active={0} tabs={["stats.py", "test_stats.py", "README.md"]} />
      <div className="grid text-left md:grid-cols-[1.25fr_1fr]">
        <pre className="overflow-x-auto border-b border-slate-200 p-5 font-mono text-[0.75rem] leading-6 text-slate-700 md:border-r md:border-b-0">
          <Code />
        </pre>
        <div className="flex flex-col">
          <div className="border-b border-slate-200 bg-slate-950 p-5 font-mono text-[0.75rem] leading-6 text-slate-300">
            <p>
              <span className="text-slate-500">$</span> uv run pytest -q
            </p>
            <p className="text-emerald-400">........................ [100%]</p>
            <p>
              <span className="text-emerald-400">24 passed</span> in 0.41s
            </p>
            <p className="mt-2">
              <span className="text-slate-500">$</span> git push origin assignment-04
            </p>
          </div>
          <dl className="grid flex-1 grid-cols-2 text-sm">
            {[
              ["Track", "Foundations for AI"],
              ["Module", "Engineering practice"],
              ["Reviewer", "Instructor"],
            ].map(([k, v]) => (
              <div className="border-b border-r border-slate-200 p-4 even:border-r-0" key={k}>
                <dt className="font-mono text-[0.65rem] uppercase tracking-wider text-slate-400">
                  {k}
                </dt>
                <dd className="mt-1 text-slate-800">{v}</dd>
              </div>
            ))}
            <div className="border-b border-slate-200 p-4">
              <dt className="font-mono text-[0.65rem] uppercase tracking-wider text-slate-400">
                Status
              </dt>
              <dd className="mt-1 inline-flex items-center gap-1.5 font-medium text-verified">
                <CircleCheck aria-hidden="true" className="size-4" /> pytest signed off
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
  );
}

function Code() {
  const kw = "text-primary";
  const str = "text-brand-purple";
  const com = "text-slate-400";
  return (
    <code>
      <span className={com}># stats.py · assignment 04</span>
      {"\n"}
      <span className={kw}>import</span> numpy <span className={kw}>as</span> np{"\n\n"}
      <span className={kw}>def</span> zscore(values: np.ndarray) -&gt; np.ndarray:{"\n"}
      {"    "}
      <span className={str}>
        &quot;&quot;&quot;Standardise; returns zeros for constant input.&quot;&quot;&quot;
      </span>
      {"\n"}
      {"    "}std = values.std(){"\n"}
      {"    "}
      <span className={kw}>if</span> std == 0:{"\n"}
      {"        "}
      <span className={kw}>return</span> np.zeros_like(values, dtype=float){"\n"}
      {"    "}
      <span className={kw}>return</span> (values - values.mean()) / std
    </code>
  );
}

const candidateSkills = [
  { tool: "Python", evidence: "Graded problem sets", ok: true },
  { tool: "pytest", evidence: "24 / 24 hidden tests", ok: true },
  { tool: "Git", evidence: "Reviewed pull request", ok: true },
  { tool: "Linux", evidence: "Practical exam", ok: true },
  { tool: "PyTorch", evidence: "Model build + eval, 91%", ok: true },
  { tool: "NumPy", evidence: "Notebook in review", ok: false },
];

function PartnerPanel() {
  return (
    <div aria-label="Example candidate review" role="img">
      <WindowBar active={0} tabs={["candidate / sample-0142", "assessments", "contact"]} />
      <div className="grid text-left md:grid-cols-[1fr_1.4fr]">
        <div className="border-b border-slate-200 p-6 md:border-r md:border-b-0">
          <p className="font-mono text-[0.65rem] uppercase tracking-wider text-slate-400">
            Sample candidate
          </p>
          <p className="mt-2 text-lg font-semibold text-slate-900">ML 2+ coursework complete</p>
          <p className="mt-1 text-sm text-slate-600">
            Foundations for AI → Applied Machine Learning
          </p>
          <dl className="mt-6 space-y-3 text-sm">
            <div className="flex justify-between border-b border-dashed border-slate-200 pb-3">
              <dt className="text-slate-500">Finder’s fee</dt>
              <dd className="font-mono text-slate-900">$0.00</dd>
            </div>
            <div className="flex justify-between border-b border-dashed border-slate-200 pb-3">
              <dt className="text-slate-500">Introduction</dt>
              <dd className="text-slate-900">Direct to candidate</dd>
            </div>
          </dl>
          <span className="mt-6 inline-flex h-9 items-center rounded-md bg-slate-900 px-3.5 text-sm font-medium text-white">
            Contact candidate
          </span>
        </div>
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50 text-left font-mono text-[0.65rem] uppercase tracking-wider text-slate-500">
              <th className="px-5 py-2.5 font-medium">Tool</th>
              <th className="px-5 py-2.5 font-medium">Evidence</th>
              <th className="px-5 py-2.5 text-right font-medium">Status</th>
            </tr>
          </thead>
          <tbody>
            {candidateSkills.map((row) => (
              <tr className="border-b border-slate-100 last:border-0" key={row.tool}>
                <td className="px-5 py-2.5 font-mono text-[0.8rem] text-slate-900">{row.tool}</td>
                <td className="px-5 py-2.5 text-slate-600">{row.evidence}</td>
                <td className="px-5 py-2.5 text-right">
                  {row.ok ? (
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-verified">
                      <CircleCheck aria-hidden="true" className="size-3.5" /> Verified
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-500">
                      <CircleDashed aria-hidden="true" className="size-3.5" /> In review
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
