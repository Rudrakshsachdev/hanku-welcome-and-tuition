import { useState, type FormEvent } from "react";
import { CheckCircle2 } from "lucide-react";

import {
  contact,
  courseTracks,
  SAMPLE_TUITION_NOTE,
  sectionIds,
  type TrackId,
} from "@/designs/shared/content";
import { estimateTuition, parseRate } from "@/designs/shared/use-tuition-estimate";
import {
  DEFAULT_USD_INR_RATE,
  formatCurrency,
  isTrackId,
  saveLocalSubmission,
} from "@/lib/hanku-data";
import { cn } from "@/lib/utils";

import { container, focus, heading } from "./chrome";

const field =
  "h-11 w-full rounded-lg border border-slate-200 bg-white px-3 text-[0.95rem] text-brand-ink outline-none transition-shadow focus:border-primary focus:ring-2 focus:ring-primary/20";
const label = "text-sm font-medium text-brand-ink";

export function EnrollG({
  trackId,
  onTrack,
}: {
  trackId: TrackId;
  onTrack: (id: TrackId) => void;
}) {
  const [rateInput, setRateInput] = useState(String(DEFAULT_USD_INR_RATE));
  const [usd, setUsd] = useState("100");
  const [submitted, setSubmitted] = useState("");
  const [error, setError] = useState("");
  const rate = parseRate(rateInput);
  const usdNumber = Number(usd);
  const inrFromUsd = Number.isFinite(usdNumber) && usdNumber >= 0 ? usdNumber * rate : 0;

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
    <section className="py-20 sm:py-24" id={sectionIds.enroll}>
      <div className={container}>
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-primary">Enroll</p>
          <h2 className={cn(heading, "mt-2 text-[2rem] leading-tight sm:text-[2.5rem]")}>
            Apply, and compare costs in dollars or rupees
          </h2>
          <p className="mt-3 text-base leading-7 text-slate-600">
            The application takes a few minutes. An advisor will reply with start dates and your
            confirmed tuition.
          </p>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Form */}
          <form
            className="grid content-start gap-5 sm:grid-cols-2 lg:col-span-7"
            onSubmit={handleSubmit}
          >
            {submitted ? (
              <p
                className="flex gap-2 rounded-lg bg-verified/10 px-4 py-3 text-sm text-brand-ink sm:col-span-2"
                role="status"
              >
                <CheckCircle2 aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-verified" />
                Thanks, {submitted}. Your application is saved in this browser; we’ll be in touch.
              </p>
            ) : null}
            {error ? (
              <p
                className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700 sm:col-span-2"
                role="alert"
              >
                {error}
              </p>
            ) : null}
            <label className="grid gap-1.5">
              <span className={label}>Full name</span>
              <input autoComplete="name" className={field} name="fullName" required />
            </label>
            <label className="grid gap-1.5">
              <span className={label}>Email</span>
              <input autoComplete="email" className={field} name="email" required type="email" />
            </label>
            <label className="grid gap-1.5">
              <span className={label}>Phone</span>
              <input
                autoComplete="tel"
                className={field}
                name="phone"
                placeholder="Include country code"
                required
                type="tel"
              />
            </label>
            <label className="grid gap-1.5">
              <span className={label}>Course</span>
              <select
                className={field}
                name="track"
                onChange={(e) => {
                  if (isTrackId(e.target.value)) onTrack(e.target.value);
                }}
                value={trackId}
              >
                {courseTracks.map((t, i) => (
                  <option key={t.id} value={t.id}>
                    Stage {i + 1} · {t.name}
                  </option>
                ))}
              </select>
            </label>
            <label className="grid gap-1.5">
              <span className={label}>When would you like to start?</span>
              <select className={field} defaultValue="" name="startWindow" required>
                <option disabled value="">
                  Choose one
                </option>
                <option value="next">Next available cohort</option>
                <option value="three-months">Within 3 months</option>
                <option value="six-months">Within 6 months</option>
                <option value="flexible">I’m flexible</option>
              </select>
            </label>
            <label className="grid gap-1.5">
              <span className={label}>I’d like to pay in</span>
              <select className={field} defaultValue="USD" name="currency">
                <option value="USD">US dollars ($)</option>
                <option value="INR">Indian rupees (₹)</option>
              </select>
            </label>
            <div className="flex flex-col gap-3 pt-2 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm text-slate-500">
                Questions first?{" "}
                <a className="text-primary hover:underline" href={`mailto:${contact.email}`}>
                  {contact.email}
                </a>
              </p>
              <button
                className={`h-11 cursor-pointer rounded-lg bg-primary px-6 text-sm font-medium text-white hover:bg-primary/90 ${focus}`}
                type="submit"
              >
                Send application
              </button>
            </div>
          </form>

          {/* Converter */}
          <div className="lg:col-span-5">
            <div className="flex items-baseline justify-between gap-3">
              <h3 className={cn(heading, "text-lg")}>Tuition in USD and INR</h3>
              <label className="flex items-center gap-1.5 text-xs text-slate-500">
                $1 = ₹
                <input
                  aria-label="Rupees per US dollar"
                  className="h-8 w-20 rounded-md border border-slate-200 px-2 text-right tabular-nums text-brand-ink outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                  inputMode="decimal"
                  min="0.01"
                  onChange={(e) => setRateInput(e.target.value)}
                  step="0.01"
                  type="number"
                  value={rateInput}
                />
              </label>
            </div>
            <table className="mt-4 w-full text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-left text-xs text-slate-500">
                  <th className="py-2 font-medium">Course</th>
                  <th className="py-2 text-right font-medium">USD</th>
                  <th className="py-2 text-right font-medium">INR</th>
                </tr>
              </thead>
              <tbody>
                {courseTracks.map((t) => {
                  const p = estimateTuition(t.id, rate);
                  const selected = t.id === trackId;
                  return (
                    <tr
                      className={cn(
                        "cursor-pointer border-b border-slate-100",
                        selected && "bg-accent/50",
                      )}
                      key={t.id}
                      onClick={() => onTrack(t.id)}
                    >
                      <th
                        className={cn(
                          "py-3 pl-2 text-left font-normal",
                          selected ? "font-medium text-primary" : "text-slate-700",
                        )}
                        scope="row"
                      >
                        {t.name}
                      </th>
                      <td className="py-3 text-right tabular-nums text-brand-ink">{p.usdLabel}</td>
                      <td className="py-3 pr-2 text-right tabular-nums text-brand-ink">
                        {p.inrLabel}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            <p className="mt-3 text-xs leading-5 text-slate-500">{SAMPLE_TUITION_NOTE}</p>

            <div className="mt-8 border-t border-slate-200 pt-6">
              <p className="text-sm font-medium text-brand-ink">Quick converter</p>
              <div className="mt-3 grid grid-cols-[1fr_auto_1fr] items-end gap-3">
                <label className="grid gap-1.5 text-xs text-slate-500">
                  US dollars
                  <input
                    className={cn(field, "tabular-nums")}
                    inputMode="decimal"
                    min="0"
                    onChange={(e) => setUsd(e.target.value)}
                    type="number"
                    value={usd}
                  />
                </label>
                <span aria-hidden="true" className="pb-3 text-slate-400">
                  =
                </span>
                <label className="grid gap-1.5 text-xs text-slate-500">
                  Indian rupees
                  <input
                    className={cn(field, "tabular-nums")}
                    inputMode="decimal"
                    min="0"
                    onChange={(e) => {
                      const inr = Number(e.target.value);
                      setUsd(
                        Number.isFinite(inr) ? String(Math.round((inr / rate) * 100) / 100) : "",
                      );
                    }}
                    type="number"
                    value={Math.round(inrFromUsd * 100) / 100}
                  />
                </label>
              </div>
              <p aria-live="polite" className="mt-2 text-xs text-slate-500">
                {formatCurrency(usdNumber || 0, "USD")} ≈ {formatCurrency(inrFromUsd, "INR")}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
