import { useState, type FormEvent } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { AlertCircle, CheckCircle2 } from "lucide-react";

import { HankuFooter, HankuHeader, SectionHeader } from "@/components/hanku-shared";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import {
  convertUsdToInr,
  courseTracks,
  DEFAULT_USD_INR_RATE,
  formatCurrency,
  isTrackId,
  saveLocalSubmission,
  type TrackId,
} from "@/lib/hanku-data";

type EnrollSearch = { track?: TrackId };

export const Route = createFileRoute("/enroll")({
  // Optional ?track=intro|foundations|applied preselects a course (used by the curriculum tabs).
  validateSearch: (search: Record<string, unknown>): EnrollSearch => {
    const track = search["track"];
    return isTrackId(track) ? { track } : {};
  },
  head: () => ({
    meta: [
      { title: "Enroll at Hanku | Applied AI Coursework" },
      {
        name: "description",
        content: "Apply for a Hanku AI course and see tuition in US dollars or Indian rupees.",
      },
      { property: "og:title", content: "Enroll at Hanku | Applied AI Coursework" },
      {
        property: "og:description",
        content: "Apply for a Hanku AI course and see tuition in US dollars or Indian rupees.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: EnrollmentPage,
});

type Currency = "USD" | "INR";

function EnrollmentPage() {
  const search = Route.useSearch();
  const [trackId, setTrackId] = useState<TrackId>(search.track ?? "foundations");
  const [background, setBackground] = useState("");
  const [startWindow, setStartWindow] = useState("");
  const [currency, setCurrency] = useState<Currency>("USD");
  const [exchangeRate, setExchangeRate] = useState(String(DEFAULT_USD_INR_RATE));
  const [submittedName, setSubmittedName] = useState("");
  const [saveError, setSaveError] = useState("");
  const selectedTrack = courseTracks.find((track) => track.id === trackId);

  if (!selectedTrack) return null;

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaveError("");
    const formData = new FormData(event.currentTarget);
    const values: Record<string, string> = {};
    for (const [key, value] of formData.entries()) {
      values[key] = typeof value === "string" ? value : value.name;
    }

    try {
      saveLocalSubmission("hanku-enrollment-submissions", values);
      setSubmittedName(values["fullName"] ?? "there");
    } catch {
      setSaveError(
        "This browser couldn’t save your application. Please try again, or email info@hanku.com.",
      );
    }
  }

  const parsedRate = Number(exchangeRate);
  const safeRate =
    Number.isFinite(parsedRate) && parsedRate > 0 ? parsedRate : DEFAULT_USD_INR_RATE;
  const tuition = selectedTrack.tuitionUsd;
  const convertedTuition = tuition === null ? null : convertUsdToInr(tuition, safeRate);
  const displayedTuition =
    tuition === null
      ? null
      : formatCurrency(currency === "USD" ? tuition : (convertedTuition ?? 0), currency);

  return (
    <>
      <HankuHeader />
      <main className="site-container min-h-[65vh] py-12 md:py-20">
        <SectionHeader
          as="h1"
          description="Tell us where you’re starting and which course you want to take. We’ll follow up about the next available start date."
          eyebrow="Enrollment application"
          title="Apply for a course."
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:gap-10">
          <section aria-labelledby="application-heading" className="lg:col-span-7">
            <Card>
              <CardHeader className="border-b border-border">
                <h2 className="text-xl" id="application-heading">
                  Your details
                </h2>
                <CardDescription>All fields are required.</CardDescription>
              </CardHeader>
              <CardContent className="pt-6">
                {submittedName ? (
                  <Alert className="mb-6" role="status" variant="success">
                    <CheckCircle2 aria-hidden="true" className="size-4" />
                    <AlertTitle>Thanks, {submittedName}.</AlertTitle>
                    <AlertDescription className="text-muted-foreground">
                      Your application is saved in this browser. We&apos;ll be in touch about{" "}
                      {selectedTrack.name}.
                    </AlertDescription>
                  </Alert>
                ) : null}
                {saveError ? (
                  <Alert className="mb-6" variant="destructive">
                    <AlertCircle aria-hidden="true" className="size-4" />
                    <AlertDescription>{saveError}</AlertDescription>
                  </Alert>
                ) : null}

                <form
                  className="grid gap-5 sm:grid-cols-2"
                  id="enrollment-form"
                  onSubmit={handleSubmit}
                >
                  <div className="grid gap-2">
                    <Label htmlFor="full-name">Full name</Label>
                    <Input
                      autoComplete="name"
                      id="full-name"
                      name="fullName"
                      placeholder="Your name"
                      required
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="email">Email address</Label>
                    <Input
                      autoComplete="email"
                      id="email"
                      name="email"
                      placeholder="you@example.com"
                      required
                      type="email"
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="phone">Phone number</Label>
                    <Input
                      autoComplete="tel"
                      id="phone"
                      name="phone"
                      placeholder="Include country code"
                      required
                      type="tel"
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="background">Your background</Label>
                    <Select
                      name="background"
                      onValueChange={setBackground}
                      required
                      value={background}
                    >
                      <SelectTrigger id="background">
                        <SelectValue placeholder="Choose one" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="new">New to coding</SelectItem>
                        <SelectItem value="some">Some programming experience</SelectItem>
                        <SelectItem value="degree">
                          Studying computer science or engineering
                        </SelectItem>
                        <SelectItem value="working">Working in a technical role</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="track">Course</Label>
                    <Select
                      name="track"
                      onValueChange={(value) => {
                        if (isTrackId(value)) setTrackId(value);
                      }}
                      required
                      value={trackId}
                    >
                      <SelectTrigger id="track">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {courseTracks.map((track) => (
                          <SelectItem key={track.id} value={track.id}>
                            {track.code} · {track.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="start-window">When do you want to start?</Label>
                    <Select
                      name="startWindow"
                      onValueChange={setStartWindow}
                      required
                      value={startWindow}
                    >
                      <SelectTrigger id="start-window">
                        <SelectValue placeholder="Choose a start window" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="next">Next available cohort</SelectItem>
                        <SelectItem value="three-months">Within 3 months</SelectItem>
                        <SelectItem value="six-months">Within 6 months</SelectItem>
                        <SelectItem value="flexible">I&apos;m flexible</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </form>
              </CardContent>
              <CardFooter className="flex-wrap justify-between gap-4 border-t border-border pt-5">
                <p className="text-sm text-muted-foreground">
                  Questions first?{" "}
                  <a
                    className="text-primary underline underline-offset-4"
                    href="mailto:info@hanku.com"
                  >
                    info@hanku.com
                  </a>
                </p>
                <Button form="enrollment-form" size="lg" type="submit">
                  Send application
                </Button>
              </CardFooter>
            </Card>
          </section>

          <aside aria-labelledby="estimator-heading" className="lg:col-span-5">
            <Card className="lg:sticky lg:top-24">
              <CardHeader className="border-b border-border">
                <p className="eyebrow">Tuition · USD / INR</p>
                <h2 className="text-xl" id="estimator-heading">
                  See tuition in your currency
                </h2>
                <CardDescription>
                  Pick a course in the form, then switch between US dollars and Indian rupees.
                </CardDescription>
              </CardHeader>
              <CardContent className="grid gap-5 pt-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <Label id="currency-label">Show prices in</Label>
                  <ToggleGroup
                    aria-labelledby="currency-label"
                    className="rounded-md border border-input bg-card p-0.5"
                    onValueChange={(value) => {
                      if (value === "USD" || value === "INR") setCurrency(value);
                    }}
                    type="single"
                    value={currency}
                  >
                    <ToggleGroupItem
                      className="h-7 rounded-sm px-3 font-mono text-xs data-[state=on]:bg-primary data-[state=on]:text-primary-foreground"
                      value="USD"
                    >
                      USD $
                    </ToggleGroupItem>
                    <ToggleGroupItem
                      className="h-7 rounded-sm px-3 font-mono text-xs data-[state=on]:bg-primary data-[state=on]:text-primary-foreground"
                      value="INR"
                    >
                      INR ₹
                    </ToggleGroupItem>
                  </ToggleGroup>
                </div>

                <div className="grid gap-2">
                  <Label htmlFor="exchange-rate">Exchange rate (INR per 1 USD)</Label>
                  <Input
                    className="font-mono"
                    id="exchange-rate"
                    inputMode="decimal"
                    min="0.01"
                    onChange={(event) => setExchangeRate(event.target.value)}
                    step="0.01"
                    type="number"
                    value={exchangeRate}
                  />
                  <p aria-live="polite" className="font-mono text-xs text-muted-foreground">
                    1 USD = {safeRate.toFixed(2)} INR
                  </p>
                </div>

                <Separator />

                <dl className="grid gap-3 text-sm">
                  <div className="flex items-baseline justify-between gap-4">
                    <dt className="text-muted-foreground">Course</dt>
                    <dd className="text-right font-medium">
                      <span className="mr-1.5 font-mono text-xs text-primary">
                        {selectedTrack.code}
                      </span>
                      {selectedTrack.name}
                    </dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-4">
                    <dt className="text-muted-foreground">Converted using</dt>
                    <dd className="font-mono text-xs">
                      {currency === "USD" ? "USD price" : `${safeRate.toFixed(2)} INR / USD`}
                    </dd>
                  </div>
                </dl>

                <Separator />

                <div aria-live="polite" className="flex items-baseline justify-between gap-4">
                  <span className="font-medium">Estimated tuition</span>
                  {displayedTuition ? (
                    <span className="font-display text-2xl font-semibold tracking-tight">
                      {displayedTuition}
                    </span>
                  ) : (
                    <Badge variant="outline">Price on request</Badge>
                  )}
                </div>
              </CardContent>
              <CardFooter className="flex-col items-start gap-3 border-t border-border bg-background pt-5 text-xs leading-5 text-muted-foreground">
                {tuition === null ? (
                  <p>
                    Hanku confirms tuition for each course. We haven&apos;t listed a price for this
                    course here yet, so we&apos;ll send it with your follow-up.
                  </p>
                ) : (
                  <p>Rupee amounts are estimates based on the exchange rate above.</p>
                )}
                <Button asChild variant="link">
                  <Link hash="curriculum" to="/">
                    Compare the courses
                  </Link>
                </Button>
              </CardFooter>
            </Card>
          </aside>
        </div>
      </main>
      <HankuFooter />
    </>
  );
}
