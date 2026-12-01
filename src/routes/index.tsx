import { createFileRoute, Link, redirect } from "@tanstack/react-router";
import { ArrowRight, ChevronRight } from "lucide-react";

import { HankuFooter, HankuHeader, SectionHeader } from "@/components/hanku-shared";
import { HeroEdTech } from "@/components/hero-edtech";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { courseTracks, DEFAULT_USD_INR_RATE } from "@/lib/hanku-data";

export const Route = createFileRoute("/")({
  // Design review: send "/" (and every "home" link) to Design 1.
  // Delete this beforeLoad to bring back the original homepage below.
  beforeLoad: () => {
    throw redirect({ to: "/design-1", replace: true });
  },
  head: () => ({
    meta: [
      { title: "Hanku | AI, Machine Learning & Robotics Courses" },
      {
        name: "description",
        content:
          "Applied AI, machine learning, computer vision, and robotics courses with verified transcripts and direct employer hiring.",
      },
      { property: "og:title", content: "Hanku | AI, Machine Learning & Robotics Courses" },
      {
        property: "og:description",
        content:
          "Applied AI, machine learning, computer vision, and robotics courses with verified transcripts and direct employer hiring.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Index,
});

const hiringSteps = [
  [
    "01",
    "Share the role",
    "Tell us the technical stack, responsibilities, and timeline for your team.",
  ],
  [
    "02",
    "Meet matched candidates",
    "We introduce learners who have completed Machine Learning 2+ coursework.",
  ],
  [
    "03",
    "Review verified work",
    "Inspect graded modules, assessments, and test results before interviewing.",
  ],
  [
    "04",
    "Hire directly",
    "Make an offer directly to the candidate. Hanku charges zero finder’s fees.",
  ],
] as const;

const faqs = [
  [
    "Do I need to know how to code?",
    "Not for Intro to AI or Foundations for AI. Both start from zero. Applied Machine Learning assumes you’re comfortable with programming and basic math, either from Foundations for AI or from a degree.",
  ],
  [
    "How much time does it take each week?",
    "Plan on 4–6 hours a week. Study is self-paced, with expert instruction alongside it.",
  ],
  [
    "What goes on my transcript?",
    "Each course you complete, the grade you earned, and the tools you’ve been signed off on, such as pytest, Git, and PyTorch. Everything on it comes from your assessed work, not from self-reported claims.",
  ],
  [
    "How much does tuition cost?",
    "Hanku confirms tuition for each course. On the enrollment page you can view it in US dollars or Indian rupees.",
  ],
  ["What do employers pay?", "There’s no finder’s fee. Employers hire candidates directly."],
  [
    "How do I sign into the classroom?",
    "Use Sign into Classroom at the top of any page. If you have trouble getting in, email info@hanku.com.",
  ],
] as const;

function Index() {
  return (
    <>
      <HankuHeader />
      <main id="main">
        {/* Hero */}
        <HeroEdTech className="border-b border-border" />

        {/* Three Courses */}
        <section className="site-container py-16 md:py-24" id="curriculum">
          <SectionHeader
            description="Three structured courses. Start at the beginning with no coding experience, or begin with Applied Machine Learning if you already program."
            title="Courses"
          />

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {courseTracks.map((track) => (
              <article
                className="flex flex-col rounded-md border border-border bg-card p-6"
                key={track.id}
              >
                <div className="border-b border-border pb-4">
                  <p className="text-xs font-medium text-muted-foreground">
                    {track.code} · {track.stage}
                  </p>
                  <h3 className="mt-1.5 text-xl font-semibold text-foreground">{track.name}</h3>
                  <p className="mt-2.5 text-sm leading-6 text-muted-foreground">{track.overview}</p>
                </div>

                <dl className="grid gap-3 border-b border-border py-4 text-sm">
                  <div>
                    <dt className="text-xs font-medium text-muted-foreground">For</dt>
                    <dd className="mt-0.5 text-foreground">{track.audience}</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-medium text-muted-foreground">Prerequisite</dt>
                    <dd className="mt-0.5 text-foreground">{track.prerequisite}</dd>
                  </div>
                </dl>

                <div className="py-4">
                  <p className="text-xs font-medium text-muted-foreground">Core topics</p>
                  <ul className="mt-2.5 space-y-2 text-sm leading-6 text-foreground">
                    {track.topics.map((topic) => (
                      <li className="flex gap-2.5" key={topic}>
                        <span aria-hidden="true" className="text-muted-foreground">
                          —
                        </span>
                        <span>{topic}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {track.tools.length > 0 ? (
                  <div className="flex flex-wrap gap-1.5 pb-5">
                    {track.tools.map((tool) => (
                      <Badge key={tool} variant="tool">
                        {tool}
                      </Badge>
                    ))}
                  </div>
                ) : null}

                <div className="mt-auto border-t border-border pt-4">
                  <Link
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline underline-offset-4"
                    search={{ track: track.id }}
                    to="/enroll"
                  >
                    Apply for {track.name}
                    <ArrowRight aria-hidden="true" className="size-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* How Employers Hire (Zero Finder's Fees) */}
        <section className="border-y border-border bg-card py-16 md:py-24" id="learners">
          <div className="site-container" id="hiring-process">
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <SectionHeader
                description="Employers review candidates who have completed Machine Learning 2+ coursework—inspecting graded modules and test results directly, with zero finder’s fees."
                title="Direct hiring for engineering teams"
              />
              <Button asChild className="self-start md:self-auto" variant="outline">
                <Link hash="request-candidates" to="/hiring-partners">
                  Request candidates <ChevronRight aria-hidden="true" />
                </Link>
              </Button>
            </div>

            <ol className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {hiringSteps.map(([number, title, description]) => (
                <li className="rounded-md border border-border bg-background p-5" key={number}>
                  <span className="font-mono text-xs text-primary">{number}</span>
                  <h3 className="mt-2 text-base font-semibold text-foreground">{title}</h3>
                  <p className="mt-1.5 text-sm leading-6 text-muted-foreground">{description}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Enrollment & USD / INR Details */}
        <section className="site-container py-16 md:py-24" id="enrollment">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-6">
              <SectionHeader
                description="Study at a steady 4–6 hours per week with self-paced lessons and expert instruction. Tuition is confirmed per course and can be viewed in US dollars (USD) or Indian rupees (INR) when you apply."
                title="Enrollment and tuition"
              />
              <div className="mt-6 flex flex-wrap gap-3">
                <Button asChild>
                  <Link to="/enroll">
                    Start an application <ChevronRight aria-hidden="true" />
                  </Link>
                </Button>
                <Button asChild variant="outline">
                  <Link hash="curriculum" to="/">
                    Compare courses
                  </Link>
                </Button>
              </div>
            </div>

            <div className="rounded-md border border-border bg-card lg:col-span-6">
              <dl className="divide-y divide-border text-sm">
                <div className="grid grid-cols-1 gap-1 px-5 py-4 sm:grid-cols-[11rem_1fr] sm:gap-4">
                  <dt className="font-medium text-muted-foreground">Weekly commitment</dt>
                  <dd className="text-foreground">
                    4–6 hours per week, self-paced with instruction
                  </dd>
                </div>
                <div className="grid grid-cols-1 gap-1 px-5 py-4 sm:grid-cols-[11rem_1fr] sm:gap-4">
                  <dt className="font-medium text-muted-foreground">Verification</dt>
                  <dd className="text-foreground">
                    Graded coursework and tool sign-offs (pytest, Git, Linux, PyTorch)
                  </dd>
                </div>
                <div className="grid grid-cols-1 gap-1 px-5 py-4 sm:grid-cols-[11rem_1fr] sm:gap-4">
                  <dt className="font-medium text-muted-foreground">Tuition currencies</dt>
                  <dd className="text-foreground">Confirmed per course in USD ($) or INR (₹)</dd>
                </div>
                <div className="grid grid-cols-1 gap-1 px-5 py-4 sm:grid-cols-[11rem_1fr] sm:gap-4">
                  <dt className="font-medium text-muted-foreground">Reference rate</dt>
                  <dd className="font-mono text-xs leading-6 text-foreground">
                    1 USD = ₹{DEFAULT_USD_INR_RATE.toFixed(2)} INR on the enrollment page
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </section>

        {/* About + Common Questions */}
        <section className="border-t border-border bg-card py-16 md:py-24" id="about">
          <div className="site-container grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <SectionHeader title="About Hanku" />
              <div className="mt-4 space-y-4 text-base leading-7 text-muted-foreground">
                <p>
                  Hanku combines self-paced study with expert instruction. Learners demonstrate what
                  they know through coursework, assessments, and projects, and that record goes with
                  them when they apply for jobs.
                </p>
                <p>
                  Employers get a clear picture of each candidate, and candidates get credit for the
                  work they actually did. Based in Malvern, Pennsylvania.
                </p>
              </div>
            </div>
            <div className="lg:col-span-6 lg:col-start-7">
              <h2 className="mb-3 text-xl font-semibold text-foreground">Common questions</h2>
              <Accordion className="border-t border-border" collapsible type="single">
                {faqs.map(([question, answer]) => (
                  <AccordionItem key={question} value={question}>
                    <AccordionTrigger className="py-4 text-left text-base">
                      {question}
                    </AccordionTrigger>
                    <AccordionContent className="pr-8 leading-7 text-muted-foreground">
                      {answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </div>
        </section>
      </main>
      <HankuFooter />
    </>
  );
}
