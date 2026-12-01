import { useState, type FormEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { AlertCircle, BadgeCheck, CheckCircle2 } from "lucide-react";

import { HankuFooter, HankuHeader, SectionHeader } from "@/components/hanku-shared";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { saveLocalSubmission } from "@/lib/hanku-data";

export const Route = createFileRoute("/hiring-partners")({
  head: () => ({
    meta: [
      { title: "Hiring Partners | Hanku Verified AI Talent" },
      {
        name: "description",
        content:
          "Read verified AI coursework before you interview, and hire Hanku candidates directly with no finder’s fee.",
      },
      { property: "og:title", content: "Hiring Partners | Hanku Verified AI Talent" },
      {
        property: "og:description",
        content:
          "Read verified AI coursework before you interview, and hire Hanku candidates directly with no finder’s fee.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: HiringPartnersPage,
});

const comparison = [
  [
    "What the candidate says they did",
    "Written by the candidate",
    "Courses and module grades on record",
  ],
  [
    "Technical skills",
    "Guessed from job titles and keywords",
    "Tools signed off through graded work",
  ],
  [
    "Work samples",
    "Usually seen after the first screen",
    "Coursework and test results available up front",
  ],
  ["Fees", "Agencies often charge a placement fee", "No finder’s fee. You hire directly."],
] as const;

const facts = [
  ["Candidates", "Machine Learning 2+ coursework"],
  ["Evidence", "Graded coursework and test results"],
  ["Finder’s fee", "None"],
] as const;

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
      setSaveError(
        "This browser couldn’t save your request. Please try again, or email info@hanku.com.",
      );
    }
  }

  return (
    <>
      <HankuHeader />
      <main>
        <section className="site-container grid gap-10 py-16 md:py-24 lg:grid-cols-12 lg:items-end">
          <SectionHeader
            as="h1"
            className="lg:col-span-7"
            description="Every Hanku candidate comes with a transcript of graded coursework. Read it before the first call, then hire directly, with no finder’s fee."
            eyebrow="Hiring partners"
            title="Hire engineers whose work you can check."
          />
          <dl className="divide-y divide-border border-y border-border text-sm lg:col-span-4 lg:col-start-9">
            {facts.map(([term, detail]) => (
              <div className="flex items-baseline justify-between gap-4 py-3" key={term}>
                <dt className="text-muted-foreground">{term}</dt>
                <dd className="text-right text-foreground">{detail}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section
          aria-labelledby="comparison-heading"
          className="border-y border-border bg-secondary/60 py-16 md:py-24"
        >
          <div className="site-container">
            <SectionHeader
              description="A résumé is a fine introduction, but it’s hard to tell what someone can actually build from titles and a skills list."
              eyebrow="Résumés vs. transcripts"
              title={<span id="comparison-heading">What you see before the interview.</span>}
            />
            <Card className="mt-10 overflow-hidden">
              <Table>
                <TableCaption className="sr-only">
                  Traditional résumé screening compared with Hanku verified transcripts
                </TableCaption>
                <TableHeader className="hidden md:table-header-group">
                  <TableRow className="bg-background hover:bg-background">
                    <TableHead className="w-1/4 pl-6 text-xs uppercase tracking-wider">
                      Question
                    </TableHead>
                    <TableHead className="w-[37.5%] text-xs uppercase tracking-wider">
                      Résumé screening
                    </TableHead>
                    <TableHead className="pr-6 text-xs uppercase tracking-wider text-primary">
                      <span className="inline-flex items-center gap-1.5">
                        <BadgeCheck aria-hidden="true" className="size-3.5 text-verified" /> Hanku
                        transcript
                      </span>
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {comparison.map(([label, traditional, verified]) => (
                    <TableRow
                      className="grid gap-2 px-6 py-5 hover:bg-transparent md:table-row md:p-0"
                      key={label}
                    >
                      <TableCell className="p-0 font-medium text-foreground md:py-4 md:pl-6 md:align-top">
                        {label}
                      </TableCell>
                      <TableCell className="p-0 leading-6 text-muted-foreground md:py-4 md:align-top">
                        <span className="eyebrow mr-2 md:hidden">Résumé</span>
                        {traditional}
                      </TableCell>
                      <TableCell className="p-0 leading-6 text-foreground md:py-4 md:pr-6 md:align-top">
                        <span className="eyebrow mr-2 text-primary md:hidden">Hanku</span>
                        {verified}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Card>
          </div>
        </section>

        <section
          className="site-container grid gap-10 py-16 md:py-24 lg:grid-cols-12"
          id="request-candidates"
        >
          <div className="lg:col-span-5">
            <SectionHeader
              description="Tell us the role, the stack, and when you need someone. We’ll follow up with candidates whose verified coursework fits."
              eyebrow="Employer intake"
              title="Tell us who you need."
            />
            <div className="mt-6 flex flex-wrap gap-2">
              <Badge variant="outline">Direct hiring</Badge>
              <Badge variant="outline">No finder’s fee</Badge>
            </div>
          </div>

          <Card className="lg:col-span-6 lg:col-start-7">
            <CardHeader className="border-b border-border">
              <h3 className="text-xl">Request candidates</h3>
              <CardDescription>All fields are required.</CardDescription>
            </CardHeader>
            <CardContent className="pt-6">
              {submitted ? (
                <Alert className="mb-6" role="status" variant="success">
                  <CheckCircle2 aria-hidden="true" className="size-4" />
                  <AlertTitle>Request received.</AlertTitle>
                  <AlertDescription className="text-muted-foreground">
                    It&apos;s saved in this browser. We&apos;ll follow up about candidates for your
                    role.
                  </AlertDescription>
                </Alert>
              ) : null}
              {saveError ? (
                <Alert className="mb-6" variant="destructive">
                  <AlertCircle aria-hidden="true" className="size-4" />
                  <AlertDescription>{saveError}</AlertDescription>
                </Alert>
              ) : null}
              <form className="grid gap-5 sm:grid-cols-2" id="hiring-form" onSubmit={handleSubmit}>
                <div className="grid gap-2">
                  <Label htmlFor="company">Company</Label>
                  <Input
                    autoComplete="organization"
                    id="company"
                    name="company"
                    placeholder="Company name"
                    required
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="work-email">Work email</Label>
                  <Input
                    autoComplete="email"
                    id="work-email"
                    name="workEmail"
                    placeholder="you@company.com"
                    required
                    type="email"
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="role-title">Role title</Label>
                  <Input
                    id="role-title"
                    name="roleTitle"
                    placeholder="e.g. Machine Learning Engineer"
                    required
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="timeline">When do you need them?</Label>
                  <Input id="timeline" name="timeline" placeholder="e.g. Next quarter" required />
                </div>
                <div className="grid gap-2 sm:col-span-2">
                  <Label htmlFor="technical-stack">Technical stack</Label>
                  <Input
                    id="technical-stack"
                    name="technicalStack"
                    placeholder="e.g. Python, PyTorch, computer vision, ROS"
                    required
                  />
                </div>
              </form>
            </CardContent>
            <CardFooter className="justify-end border-t border-border pt-5">
              <Button form="hiring-form" size="lg" type="submit">
                Request candidates
              </Button>
            </CardFooter>
          </Card>
        </section>
      </main>
      <HankuFooter />
    </>
  );
}
