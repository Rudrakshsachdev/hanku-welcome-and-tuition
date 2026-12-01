import { useState, type FormEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { CheckCircle2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { HankuFooter, HankuHeader } from "@/components/hanku-shared";
import { saveLocalSubmission } from "@/lib/hanku-data";

export const Route = createFileRoute("/hiring-partners")({
  head: () => ({
    meta: [
      { title: "Hiring Partners | Hanku Verified AI Talent" },
      { name: "description", content: "Review assessed AI coursework and request candidates from Hanku’s verified talent pool." },
      { property: "og:title", content: "Hiring Partners | Hanku Verified AI Talent" },
      { property: "og:description", content: "Review assessed AI coursework and request candidates from Hanku’s verified talent pool." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: HiringPartnersPage,
});

const comparison = [
  ["Candidate claims", "Summarized by the candidate", "Coursework and module grades documented"],
  ["Technical skills", "Inferred from titles and keywords", "Tools signed off through assessed work"],
  ["Work sample", "Often reviewed after initial screening", "Coursework and test performance available to audit"],
  ["Placement fee", "May include an agency fee", "Direct hiring with zero finder’s fee"],
];

function HiringPartnersPage() {
  const [submitted, setSubmitted] = useState(false);
  const [saveError, setSaveError] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaveError("");
    const formData = new FormData(event.currentTarget);
    const values: Record<string, string> = {};
    for (const [key, value] of formData.entries()) {
      values[key] = typeof value === "string" ? value : value.name;
    }

    try {
      saveLocalSubmission("hanku-hiring-requests", values);
      setSubmitted(true);
    } catch {
      setSaveError("This browser could not save your request. Please try again or email info@hanku.com.");
    }
  }

  return (
    <>
      <HankuHeader />
      <main>
        <section className="site-container grid gap-8 py-14 md:grid-cols-12 md:items-end md:py-20">
          <div className="md:col-span-8">
            <p className="eyebrow mb-4">Hanku · employer partnerships</p>
            <h1 className="max-w-3xl text-5xl leading-[1.05] sm:text-6xl">Vetted candidates, backed by verified work.</h1>
          </div>
          <p className="md:col-span-4 md:pb-1 leading-7 text-muted-foreground">
            Review evidence from practical AI coursework, then speak directly with candidates who match your role.
          </p>
        </section>

        <section className="border-y border-border bg-secondary/50">
          <div className="site-container py-12 md:py-16">
            <div className="grid gap-8 md:grid-cols-2 md:gap-0">
              <div className="md:pr-12">
                <p className="eyebrow mb-3">Traditional resume screening</p>
                <h2 className="text-3xl">Signals, before evidence.</h2>
                <p className="mt-3 leading-7 text-muted-foreground">A résumé is a useful introduction, but technical ability can be difficult to verify from titles and self-described skills alone.</p>
              </div>
              <div className="border-t border-border pt-8 md:border-l md:border-t-0 md:pl-12 md:pt-0">
                <p className="eyebrow mb-3 text-primary">Hanku verified transcripts</p>
                <h2 className="text-3xl">Assessed work, made visible.</h2>
                <p className="mt-3 leading-7 text-muted-foreground">Compare completed coursework, tool sign-offs, and assessment results before spending time in the interview room.</p>
              </div>
            </div>
            <div className="mt-10 border-y border-border">
              <div className="grid grid-cols-1 md:grid-cols-2 md:divide-x md:divide-border">
                {comparison.map(([label, traditional, verified]) => (
                  <div className="grid gap-3 border-b border-border py-4 last:border-b-0 md:grid-cols-[8rem_1fr] md:gap-5" key={label}>
                    <p className="eyebrow">{label}</p>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <p className="text-sm leading-6 text-muted-foreground">{traditional}</p>
                      <p className="text-sm leading-6 text-foreground">{verified}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="mt-5 hidden grid-cols-2 gap-5 text-xs font-medium text-muted-foreground md:grid">
              <span>Traditional resume screening</span>
              <span>Hanku verified transcripts</span>
            </div>
          </div>
        </section>

        <section className="site-container grid gap-10 py-14 md:grid-cols-12 md:py-20" id="request-candidates">
          <div className="md:col-span-5">
            <p className="eyebrow mb-3">Candidate request</p>
            <h2 className="text-4xl leading-tight">Tell us who you need.</h2>
            <p className="mt-4 leading-7 text-muted-foreground">
              Share the role, the stack, and your timing. Hanku will follow up about candidates with relevant verified coursework.
            </p>
            <p className="mt-7 border-t border-border pt-4 text-sm text-muted-foreground">Direct candidate matching · Zero finder&apos;s fee</p>
          </div>
          <div className="md:col-span-6 md:col-start-7">
            {submitted ? (
              <div aria-live="polite" className="flex gap-3 border-l-2 border-verified bg-verified/5 p-4">
                <CheckCircle2 aria-hidden="true" className="mt-0.5 shrink-0 text-verified" size={18} />
                <div>
                  <p className="font-medium">Request recorded.</p>
                  <p className="mt-1 text-sm leading-6 text-muted-foreground">Your request is saved in this browser. Hanku will follow up about candidates for your role.</p>
                </div>
              </div>
            ) : null}
            {saveError ? <p aria-live="assertive" className="mb-4 text-sm text-destructive">{saveError}</p> : null}
            <form className="grid gap-5 sm:grid-cols-2" onSubmit={handleSubmit}>
              <label className="grid gap-2 text-sm font-medium" htmlFor="company">Company
                <Input autoComplete="organization" id="company" name="company" placeholder="Company name" required />
              </label>
              <label className="grid gap-2 text-sm font-medium" htmlFor="work-email">Work email
                <Input autoComplete="email" id="work-email" name="workEmail" placeholder="you@company.com" required type="email" />
              </label>
              <label className="grid gap-2 text-sm font-medium" htmlFor="role-title">Role title
                <Input id="role-title" name="roleTitle" placeholder="e.g. Machine Learning Engineer" required />
              </label>
              <label className="grid gap-2 text-sm font-medium" htmlFor="timeline">Target timeline
                <Input id="timeline" name="timeline" placeholder="e.g. Next quarter" required />
              </label>
              <label className="grid gap-2 text-sm font-medium sm:col-span-2" htmlFor="technical-stack">Technical stack
                <Input id="technical-stack" name="technicalStack" placeholder="Python, PyTorch, computer vision…" required />
              </label>
              <div className="pt-1 sm:col-span-2">
                <Button size="lg" type="submit">Request candidates</Button>
              </div>
            </form>
          </div>
        </section>
      </main>
      <HankuFooter />
    </>
  );
}