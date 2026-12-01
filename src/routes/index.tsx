import { createFileRoute } from "@tanstack/react-router";
import { BadgeCheck, Check, ChevronRight, ClipboardCheck } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { HankuFooter, HankuHeader } from "@/components/hanku-shared";
import { courseTracks } from "@/lib/hanku-data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Hanku | Applied AI Engineering & Verified Placement" },
      { name: "description", content: "Rigorous AI engineering training, verified coursework, and direct employer matching with zero finder's fees." },
      { property: "og:title", content: "Hanku | Applied AI Engineering & Verified Placement" },
      { property: "og:description", content: "Rigorous AI engineering training, verified coursework, and direct employer matching with zero finder's fees." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <HankuHeader />
      <main id="main">
        <section className="site-container grid gap-12 py-16 md:py-24 lg:grid-cols-12 lg:items-center lg:gap-10">
          <div className="lg:col-span-7">
            <p className="eyebrow mb-6">Applied AI engineering &amp; verified placement</p>
            <h1 className="max-w-3xl text-5xl leading-[1.04] text-foreground sm:text-6xl">
              Rigorous AI engineering training, proven by verified coursework.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-muted-foreground">
              From foundational Linux and Python tooling to production PyTorch and Transformer systems—backed by audited transcripts and direct employer matching with zero finder&apos;s fees.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg">
                <Link to="/" hash="#curriculum">Explore Curriculum <ChevronRight aria-hidden="true" /></Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link to="/hiring-partners">Hire Vetted Engineers</Link>
              </Button>
            </div>
            <p className="mt-8 border-t border-border pt-4 text-sm text-muted-foreground">
              Structured learning · Assessed work · A record employers can inspect
            </p>
          </div>
          <TranscriptArtifact />
        </section>

        <section className="border-y border-border bg-secondary/50" id="learners">
          <div className="site-container grid gap-10 py-14 md:grid-cols-2 md:gap-0">
            <div className="md:pr-12">
              <p className="eyebrow mb-3">For learners &amp; engineers</p>
              <h2 className="text-3xl leading-tight">Build skills you can demonstrate.</h2>
              <p className="mt-4 leading-7 text-muted-foreground">
                Progress through structured coursework with real command-line practice, careful testing, and model-building. Leave with a portable transcript that makes your work easier to verify.
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {["pytest", "pylint", "black", "uv", "Git", "Linux"].map((tool) => (
                  <span className="border border-border bg-background px-2.5 py-1 font-mono text-xs" key={tool}>{tool}</span>
                ))}
              </div>
              <Button asChild className="mt-7" variant="link">
                <Link to="/enroll">Explore enrollment <ChevronRight aria-hidden="true" /></Link>
              </Button>
            </div>
            <div className="border-t border-border pt-10 md:border-l md:border-t-0 md:pl-12 md:pt-0">
              <p className="eyebrow mb-3">For hiring teams</p>
              <h2 className="text-3xl leading-tight">Review evidence before the interview.</h2>
              <p className="mt-4 leading-7 text-muted-foreground">
                Meet candidates who have completed Machine Learning 2+ coursework. Inspect assessed modules and test performance rather than relying on unverified resume claims.
              </p>
              <p className="mt-5 text-sm font-medium text-foreground">Direct hiring. Zero finder&apos;s fees.</p>
              <Button asChild className="mt-5" variant="link">
                <Link to="/hiring-partners">Talk with Hanku <ChevronRight aria-hidden="true" /></Link>
              </Button>
            </div>
          </div>
        </section>

        <section className="site-container py-16 md:py-24" id="curriculum">
          <div className="grid gap-5 md:grid-cols-12 md:items-end">
            <div className="md:col-span-7">
              <p className="eyebrow mb-3">Curriculum index</p>
              <h2 className="text-4xl leading-tight sm:text-5xl">A clear path from literacy to applied systems.</h2>
            </div>
            <p className="md:col-span-4 md:col-start-9 md:pb-1 md:text-right leading-7 text-muted-foreground">
              Three distinct tracks. Each one adds practical work to a record employers can review.
            </p>
          </div>
          <div className="mt-10 border-y border-border">
            {courseTracks.map((track) => (
              <article className="grid gap-4 border-b border-border py-6 last:border-b-0 md:grid-cols-12 md:items-center md:gap-6" key={track.id}>
                <div className="flex items-baseline gap-4 md:col-span-1">
                  <span className="font-mono text-sm text-muted-foreground">{track.code}</span>
                  <span className="eyebrow md:hidden">Track</span>
                </div>
                <div className="md:col-span-4">
                  <h3 className="text-2xl">{track.name}</h3>
                  <p className="mt-1 text-sm leading-6 text-muted-foreground">{track.audience}</p>
                </div>
                <div className="md:col-span-3">
                  <p className="eyebrow mb-1">Prerequisite</p>
                  <p className="text-sm text-foreground">{track.prerequisite}</p>
                </div>
                <div className="md:col-span-4 md:justify-self-end">
                  <SyllabusDialog track={track} />
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="border-y border-border bg-secondary/50" id="hiring-process">
          <div className="site-container py-16 md:py-20">
            <div className="grid gap-4 md:grid-cols-12 md:items-end">
              <div className="md:col-span-7">
                <p className="eyebrow mb-3">For employers</p>
                <h2 className="text-4xl leading-tight sm:text-5xl">A hiring process built around proof.</h2>
              </div>
              <Button asChild className="md:col-span-3 md:col-start-10 md:justify-self-end" variant="outline">
                <Link to="/hiring-partners">Start a conversation <ChevronRight aria-hidden="true" /></Link>
              </Button>
            </div>
            <div className="mt-10 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
              {[
                ["01", "Define the role", "Align on requirements, technical stack, and timeline."],
                ["02", "Review matched candidates", "Meet learners with verified Machine Learning 2+ coursework."],
                ["03", "Audit the record", "Review coursework, assessments, and test performance."],
                ["04", "Interview and hire", "Hire directly with zero finder’s fee."],
              ].map(([number, title, description]) => (
                <article className="border-t border-border pt-4" key={number}>
                  <p className="font-mono text-sm text-primary">{number}</p>
                  <h3 className="mt-4 text-xl">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">{description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="site-container grid gap-6 py-16 md:grid-cols-12 md:py-20" id="about">
          <div className="md:col-span-4">
            <p className="eyebrow mb-3">About Hanku</p>
            <h2 className="text-4xl leading-tight">Learning assessed through real work.</h2>
          </div>
          <div className="md:col-span-6 md:col-start-7">
            <p className="text-lg leading-8 text-muted-foreground">
              Hanku brings practical AI education and employer access into one place. Learners combine self-paced study with expert instruction, then demonstrate their progress through coursework, assessments, and projects.
            </p>
            <dl className="mt-8 grid grid-cols-2 gap-6 border-t border-border pt-5">
              <div>
                <dt className="eyebrow">Weekly commitment</dt>
                <dd className="mt-2 text-lg">4–6 hours</dd>
              </div>
              <div>
                <dt className="eyebrow">Assessment</dt>
                <dd className="mt-2 text-lg">Projects &amp; practical work</dd>
              </div>
            </dl>
            <Button asChild className="mt-7" variant="link">
              <Link to="/enroll">Discuss your next step <ChevronRight aria-hidden="true" /></Link>
            </Button>
          </div>
        </section>
      </main>
      <HankuFooter />
    </>
  );
}

function TranscriptArtifact() {
  return (
    <aside aria-label="Sample verified transcript" className="lg:col-span-5 lg:col-start-9">
      <div className="border border-border bg-card p-6 sm:p-8">
        <div className="flex items-start justify-between gap-4 border-b border-border pb-5">
          <div>
            <p className="eyebrow">Hanku · performance record</p>
            <h2 className="mt-2 text-2xl">Official transcript</h2>
          </div>
          <span className="inline-flex items-center gap-1 border border-verified/35 px-2 py-1 font-mono text-[0.62rem] font-medium text-verified">
            <BadgeCheck aria-hidden="true" size={14} /> VERIFIED
          </span>
        </div>
        <div className="grid grid-cols-2 gap-4 border-b border-border py-5 font-mono text-xs">
          <div>
            <p className="eyebrow">Candidate ID</p>
            <p className="mt-1 text-foreground">HK-2026-0841</p>
          </div>
          <div className="text-right">
            <p className="eyebrow">Record status</p>
            <p className="mt-1 text-verified">Verified</p>
          </div>
        </div>
        <div className="py-5">
          <p className="eyebrow mb-3">Completed coursework</p>
          <div className="space-y-4">
            {[
              ["01", "Foundations for AI", "94 / 100"],
              ["02", "Applied Machine Learning", "91 / 100"],
            ].map(([number, title, grade]) => (
              <div className="grid grid-cols-[2rem_1fr_auto] items-center gap-3" key={number}>
                <span className="font-mono text-xs text-muted-foreground">{number}</span>
                <span className="text-sm">{title}</span>
                <span className="font-mono text-xs">{grade}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="border-t border-border pt-5">
          <p className="eyebrow mb-3">Tooling sign-offs</p>
          <div className="flex flex-wrap gap-2">
            {["pytest", "Git", "PyTorch"].map((tool) => (
              <span className="inline-flex items-center gap-1.5 border border-border px-2 py-1 font-mono text-[0.68rem]" key={tool}>
                <Check aria-hidden="true" className="text-verified" size={12} /> {tool}
              </span>
            ))}
          </div>
        </div>
        <p className="mt-6 flex items-center gap-2 border-t border-border pt-4 text-xs text-muted-foreground">
          <ClipboardCheck aria-hidden="true" className="text-primary" size={15} />
          Coursework verified against assessed submissions
        </p>
      </div>
    </aside>
  );
}

function SyllabusDialog({ track }: { track: (typeof courseTracks)[number] }) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button className="w-full justify-between md:w-auto" variant="outline">
          Inspect syllabus <ChevronRight aria-hidden="true" />
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-xl">
        <DialogHeader>
          <p className="eyebrow">Track {track.code} · {track.prerequisite}</p>
          <DialogTitle className="font-display text-3xl">{track.name}</DialogTitle>
          <DialogDescription className="leading-6">{track.overview}</DialogDescription>
        </DialogHeader>
        <div className="mt-2 border-y border-border">
          {track.topics.map((topic, index) => (
            <div className="flex gap-4 border-b border-border py-3 last:border-b-0" key={topic}>
              <span className="font-mono text-xs text-muted-foreground">{String(index + 1).padStart(2, "0")}</span>
              <p className="text-sm leading-6">{topic}</p>
            </div>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
}
