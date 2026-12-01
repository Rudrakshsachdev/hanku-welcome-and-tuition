import { useState, type FormEvent } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { CheckCircle2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { HankuFooter, HankuHeader } from "@/components/hanku-shared";
import {
  convertUsdToInr,
  courseTracks,
  DEFAULT_USD_INR_RATE,
  formatCurrency,
  saveLocalSubmission,
  type TrackId,
} from "@/lib/hanku-data";

export const Route = createFileRoute("/enroll")({
  head: () => ({
    meta: [
      { title: "Enroll at Hanku | Applied AI Coursework" },
      { name: "description", content: "Apply to a Hanku AI learning track and review tuition in USD or INR." },
      { property: "og:title", content: "Enroll at Hanku | Applied AI Coursework" },
      { property: "og:description", content: "Apply to a Hanku AI learning track and review tuition in USD or INR." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: EnrollmentPage,
});

function EnrollmentPage() {
  const [trackId, setTrackId] = useState<TrackId>("foundations");
  const [background, setBackground] = useState("");
  const [startWindow, setStartWindow] = useState("");
  const [currency, setCurrency] = useState<"USD" | "INR">("USD");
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
      setSubmittedName(values.fullName ?? "there");
    } catch {
      setSaveError("This browser could not save your application. Please try again or email info@hanku.com.");
    }
  }

  const parsedRate = Number(exchangeRate);
  const safeRate = Number.isFinite(parsedRate) && parsedRate > 0 ? parsedRate : DEFAULT_USD_INR_RATE;
  const tuition = selectedTrack.tuitionUsd;
  const convertedTuition = tuition === null ? null : convertUsdToInr(tuition, safeRate);

  return (
    <>
      <HankuHeader />
      <main className="site-container min-h-[65vh] py-12 md:py-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          <section className="lg:col-span-7">
            <p className="eyebrow mb-3">Enrollment application</p>
            <h1 className="max-w-2xl text-4xl leading-tight sm:text-5xl">Choose a course of study.</h1>
            <p className="mt-4 max-w-xl leading-7 text-muted-foreground">
              Tell us where you are starting and what you want to learn. Hanku will follow up about the selected track and next available start window.
            </p>
            {submittedName ? (
              <div aria-live="polite" className="mt-7 flex gap-3 border-l-2 border-verified bg-verified/5 p-4">
                <CheckCircle2 aria-hidden="true" className="mt-0.5 shrink-0 text-verified" size={18} />
                <div>
                  <p className="font-medium">Thank you, {submittedName}.</p>
                  <p className="mt-1 text-sm leading-6 text-muted-foreground">Your application is saved in this browser. Hanku will follow up about your selected track.</p>
                </div>
              </div>
            ) : null}
            {saveError ? <p aria-live="assertive" className="mt-5 text-sm text-destructive">{saveError}</p> : null}
            <form className="mt-8 grid gap-5 sm:grid-cols-2" onSubmit={handleSubmit}>
              <label className="grid gap-2 text-sm font-medium" htmlFor="full-name">
                Full name
                <Input autoComplete="name" id="full-name" name="fullName" placeholder="Your name" required />
              </label>
              <label className="grid gap-2 text-sm font-medium" htmlFor="email">
                Email address
                <Input autoComplete="email" id="email" name="email" placeholder="you@example.com" required type="email" />
              </label>
              <label className="grid gap-2 text-sm font-medium" htmlFor="phone">
                Phone number
                <Input autoComplete="tel" id="phone" name="phone" placeholder="Country code + number" required type="tel" />
              </label>
              <div className="grid gap-2 text-sm font-medium">
                <label htmlFor="background">Technical background</label>
                <Select name="background" onValueChange={setBackground} required value={background}>
                  <SelectTrigger aria-label="Technical background" id="background"><SelectValue placeholder="Select your background" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="new">New to coding</SelectItem>
                    <SelectItem value="some">Some programming experience</SelectItem>
                    <SelectItem value="degree">Computer science or engineering study</SelectItem>
                    <SelectItem value="working">Working technical professional</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid gap-2 text-sm font-medium">
                <label htmlFor="track">Course track</label>
                <Select
                  name="track"
                  onValueChange={(value) => {
                    const match = courseTracks.find((track) => track.id === value);
                    if (match) setTrackId(match.id);
                  }}
                  required
                  value={trackId}
                >
                  <SelectTrigger aria-label="Course track" id="track"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {courseTracks.map((track) => <SelectItem key={track.id} value={track.id}>{track.name}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div className="grid gap-2 text-sm font-medium">
                <label htmlFor="start-window">Target start window</label>
                <Select name="startWindow" onValueChange={setStartWindow} required value={startWindow}>
                  <SelectTrigger aria-label="Target start window" id="start-window"><SelectValue placeholder="Choose a start window" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="next">Next available cohort</SelectItem>
                    <SelectItem value="three-months">Within 3 months</SelectItem>
                    <SelectItem value="six-months">Within 6 months</SelectItem>
                    <SelectItem value="flexible">Flexible</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="pt-1 sm:col-span-2">
                <Button size="lg" type="submit">Send enrollment application</Button>
              </div>
            </form>
          </section>

          <aside className="border-t border-border pt-8 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
            <p className="eyebrow mb-3">Tuition estimator</p>
            <h2 className="text-3xl">Plan in your currency.</h2>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">
              Select a track and compare a confirmed USD tuition quote in USD or INR.
            </p>
            <div className="mt-7 border-y border-border">
              <div className="flex flex-wrap items-center justify-between gap-4 py-4">
                <p className="text-sm font-medium">Display currency</p>
                <div aria-label="Display currency" className="flex gap-1" role="group">
                  <Button aria-pressed={currency === "USD"} onClick={() => setCurrency("USD")} size="sm" variant={currency === "USD" ? "default" : "outline"}>USD $</Button>
                  <Button aria-pressed={currency === "INR"} onClick={() => setCurrency("INR")} size="sm" variant={currency === "INR" ? "default" : "outline"}>INR ₹</Button>
                </div>
              </div>
              <div className="grid gap-2 border-t border-border py-4">
                <label className="text-sm font-medium" htmlFor="exchange-rate">Exchange rate · INR per USD</label>
                <Input id="exchange-rate" inputMode="decimal" min="0.01" onChange={(event) => setExchangeRate(event.target.value)} step="0.01" type="number" value={exchangeRate} />
                <p aria-live="polite" className="font-mono text-xs text-muted-foreground">1 USD = {safeRate.toFixed(2)} INR</p>
              </div>
              <div className="border-t border-border py-4">
                <p className="eyebrow">Selected track</p>
                <p className="mt-1 font-medium">{selectedTrack.name}</p>
              </div>
              <div className="grid grid-cols-[1fr_auto] gap-3 border-t border-border py-4 text-sm">
                <span className="text-muted-foreground">Tuition</span>
                <span className="font-mono text-right">{tuition === null ? "Quote needed" : formatCurrency(currency === "USD" ? tuition : convertedTuition ?? 0, currency)}</span>
                <span className="text-muted-foreground">Exchange basis</span>
                <span className="font-mono text-right">{currency === "USD" ? "USD quote" : `${safeRate.toFixed(2)} INR / USD`}</span>
              </div>
              <div className="flex items-baseline justify-between gap-4 border-t border-border py-5">
                <span className="font-medium">Estimated tuition</span>
                <span className="font-display text-xl">{tuition === null ? "Awaiting quote" : formatCurrency(currency === "USD" ? tuition : convertedTuition ?? 0, currency)}</span>
              </div>
            </div>
            {tuition === null ? (
              <p className="mt-4 text-xs leading-5 text-muted-foreground">Track fees are confirmed by Hanku; no tuition amount has been entered in this estimator yet.</p>
            ) : null}
            <Button asChild className="mt-6" variant="link">
              <Link to="/" hash="#curriculum">Review the curriculum</Link>
            </Button>
          </aside>
        </div>
      </main>
      <HankuFooter />
    </>
  );
}