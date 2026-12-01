import { useEffect, useState, type FormEvent } from "react";
import { CheckCircle2 } from "lucide-react";

import { contact, courseTracks, SAMPLE_TUITION_NOTE, sectionIds } from "@/designs/shared/content";
import { estimateTuition, type useTuitionEstimate } from "@/designs/shared/use-tuition-estimate";
import { isTrackId, saveLocalSubmission } from "@/lib/hanku-data";
import { cn } from "@/lib/utils";

import { container, display } from "./chrome";
import { stageColors } from "./theme";
import type { StartingPoint } from "./finder";

type Estimate = ReturnType<typeof useTuitionEstimate>;

const field =
  "h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-[0.95rem] text-brand-ink outline-none focus:border-primary focus:ring-2 focus:ring-primary/15";
const label = "text-sm font-medium text-brand-ink";

export function EnrollE({ est, point }: { est: Estimate; point: StartingPoint | null }) {
  const [submitted, setSubmitted] = useState("");
  const [error, setError] = useState("");
  const [background, setBackground] = useState(point?.background ?? "");

  // Follow the track finder: picking a starting point pre-fills the background field.
  useEffect(() => {
    if (point) setBackground(point.background);
  }, [point]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    const values: Record<string, string> = {};
    for (const [key, value] of new FormData(event.currentTarget).entries()) {
      values[key] = typeof value === "string" ? value : value.name;
    }
    try {
      saveLocalSubmission("hanku-enrollment-submissions", values);
      setSubmitted(values["fullName"] || "there");
    } catch {
      setError(`This browser couldn’t save your application. Please email ${contact.email}.`);
    }
  }

  return (
    <section className="border-t border-slate-200 bg-white py-20 sm:py-24" id={sectionIds.enroll}>
      <div className={container}>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-primary">Tuition & enrollment</p>
            <h2
              className={cn(
                display,
                "mt-3 text-[2.1rem] font-extrabold leading-tight tracking-[-0.03em] text-brand-ink sm:text-[2.6rem]",
              )}
            >
              Compare tuition, then apply.
            </h2>
          </div>
          <label className="flex items-center gap-3 text-sm text-slate-600">
            Exchange rate
            <span className="flex items-center gap-1.5 font-mono text-xs">
              $1 = ₹
              <input
                aria-label="Rupees per US dollar"
                className="h-9 w-24 rounded-lg border border-slate-200 px-2 text-right text-sm text-brand-ink outline-none focus:border-primary focus:ring-2 focus:ring-primary/15"
                inputMode="decimal"
                min="0.01"
                onChange={(e) => est.setRateInput(e.target.value)}
                step="0.01"
                type="number"
                value={est.rateInput}
              />
            </span>
          </label>
        </div>

        {/* Comparison table */}
        <div className="mt-10 overflow-x-auto rounded-3xl border border-slate-200">
          <table className="w-full min-w-[40rem] text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                <th className="px-5 py-3">Track</th>
                <th className="px-5 py-3">Prerequisite</th>
                <th className="px-5 py-3">Weekly time</th>
                <th className="px-5 py-3 text-right">USD</th>
                <th className="px-5 py-3 text-right">INR</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {courseTracks.map((track, i) => {
                const price = estimateTuition(track.id, est.rate);
                const selected = est.trackId === track.id;
                return (
                  <tr
                    className={cn(
                      "cursor-pointer transition-colors hover:bg-slate-50",
                      selected && "bg-accent/50 hover:bg-accent/50",
                    )}
                    key={track.id}
                    onClick={() => est.setTrackId(track.id)}
                  >
                    <th className="px-5 py-4 text-left font-normal" scope="row">
                      <span className="flex items-center gap-3">
                        <span
                          className={cn(
                            "size-2.5 shrink-0 rounded-full",
                            stageColors[track.id].solid,
                          )}
                        />
                        <span>
                          <span className={cn(display, "block font-bold text-brand-ink")}>
                            Stage {i + 1} · {track.name}
                          </span>
                          {point?.track === track.id ? (
                            <span className="text-xs font-semibold text-primary">
                              Recommended for you
                            </span>
                          ) : null}
                        </span>
                      </span>
                    </th>
                    <td className="px-5 py-4 text-slate-600">{track.prerequisite}</td>
                    <td className="px-5 py-4 text-slate-600">4–6 hours</td>
                    <td className="px-5 py-4 text-right font-mono text-brand-ink">
                      {price.usdLabel}
                    </td>
                    <td className="px-5 py-4 text-right font-mono text-brand-ink">
                      {price.inrLabel}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-xs text-slate-500">{SAMPLE_TUITION_NOTE}</p>

        {/* Enrollment form */}
        <div className="mt-14 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h3 className={cn(display, "text-2xl font-extrabold text-brand-ink")}>
              Enrollment form
            </h3>
            <p className="mt-3 text-sm leading-6 text-slate-600">
              We’ll follow up about the next start date and confirm tuition for your course. Your
              starting point and track are filled in from the finder above; change them if you like.
            </p>
            <p className="mt-4 text-sm text-slate-600">
              Prefer email?{" "}
              <a
                className="font-semibold text-primary hover:underline"
                href={`mailto:${contact.email}`}
              >
                {contact.email}
              </a>
            </p>
          </div>

          <form
            className="grid gap-5 rounded-3xl border border-slate-200 bg-brand-wash p-6 sm:grid-cols-2 sm:p-8 lg:col-span-8"
            onSubmit={handleSubmit}
          >
            {submitted ? (
              <p
                className="flex items-start gap-2 rounded-xl bg-verified/10 px-4 py-3 text-sm text-brand-ink sm:col-span-2"
                role="status"
              >
                <CheckCircle2 aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-verified" />
                Thanks, {submitted}. Your application is saved in this browser; we’ll be in touch.
              </p>
            ) : null}
            {error ? (
              <p
                className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700 sm:col-span-2"
                role="alert"
              >
                {error}
              </p>
            ) : null}
            <label className="grid gap-2">
              <span className={label}>Full name</span>
              <input autoComplete="name" className={field} name="fullName" required />
            </label>
            <label className="grid gap-2">
              <span className={label}>Email address</span>
              <input autoComplete="email" className={field} name="email" required type="email" />
            </label>
            <label className="grid gap-2">
              <span className={label}>Phone number</span>
              <input
                autoComplete="tel"
                className={field}
                name="phone"
                placeholder="Include country code"
                required
                type="tel"
              />
            </label>
            <label className="grid gap-2">
              <span className={label}>Your background</span>
              <select
                className={field}
                name="background"
                onChange={(e) => setBackground(e.target.value)}
                required
                value={background}
              >
                <option disabled value="">
                  Choose one
                </option>
                <option value="new">New to tech / manager</option>
                <option value="some">Know the basics, no AI experience</option>
                <option value="degree">CS graduate / ready for production ML</option>
                <option value="working">Working in a technical role</option>
              </select>
            </label>
            <label className="grid gap-2">
              <span className={label}>Course</span>
              <select
                className={field}
                name="track"
                onChange={(e) => {
                  if (isTrackId(e.target.value)) est.setTrackId(e.target.value);
                }}
                required
                value={est.trackId}
              >
                {courseTracks.map((t, i) => (
                  <option key={t.id} value={t.id}>
                    Stage {i + 1} · {t.name}
                  </option>
                ))}
              </select>
            </label>
            <label className="grid gap-2">
              <span className={label}>When do you want to start?</span>
              <select className={field} defaultValue="" name="startWindow" required>
                <option disabled value="">
                  Choose a start window
                </option>
                <option value="next">Next available cohort</option>
                <option value="three-months">Within 3 months</option>
                <option value="six-months">Within 6 months</option>
                <option value="flexible">I’m flexible</option>
              </select>
            </label>
            <div className="flex flex-col gap-3 border-t border-slate-200 pt-5 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm text-slate-600">
                Estimated tuition:{" "}
                <span className="font-semibold text-brand-ink">{est.estimate.usdLabel}</span>{" "}
                <span className="text-slate-400">/ {est.estimate.inrLabel}</span>
              </p>
              <button
                className="h-11 cursor-pointer rounded-full bg-primary px-6 text-sm font-semibold text-white transition-colors hover:bg-primary/90"
                type="submit"
              >
                Send application
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
