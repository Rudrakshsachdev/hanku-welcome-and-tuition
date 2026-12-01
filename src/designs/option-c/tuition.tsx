import { Link } from "@tanstack/react-router";

import { courseTracks, SAMPLE_TUITION_NOTE, sectionIds } from "@/designs/shared/content";
import { useTuitionEstimate } from "@/designs/shared/use-tuition-estimate";
import { isTrackId } from "@/lib/hanku-data";
import { cn } from "@/lib/utils";

import { container, serif } from "./chrome";

const fieldLabel = "text-[0.7rem] font-semibold uppercase tracking-[0.12em] text-slate-500";

export function TuitionC() {
  const est = useTuitionEstimate("foundations");
  const track = courseTracks.find((t) => t.id === est.trackId);
  const usdPlain = est.estimate.usd.toLocaleString("en-US");

  return (
    <section className="border-t border-slate-200 bg-white py-20" id={sectionIds.enroll}>
      <div className={cn(container, "grid gap-12 lg:grid-cols-12")}>
        <div className="lg:col-span-5">
          <p className={fieldLabel}>Enrollment &amp; tuition</p>
          <h2
            className={cn(serif, "mt-3 text-[2.1rem] font-semibold leading-tight text-brand-ink")}
          >
            Tuition, shown in full.
          </h2>
          <p className="mt-4 text-base leading-7 text-slate-600">
            Tuition is set per course and confirmed when you apply. Learners in India can view the
            same figure in rupees; the calculator shows every number it uses, including the exchange
            rate.
          </p>
          <dl className="mt-8 divide-y divide-slate-200 border-y border-slate-200 text-sm">
            {[
              ["Weekly commitment", "4–6 hours, self-paced with instruction"],
              ["Verification", "Graded coursework and tool sign-offs"],
              ["Currencies", "US dollars (USD) or Indian rupees (INR)"],
            ].map(([k, v]) => (
              <div className="grid grid-cols-[10rem_1fr] gap-4 py-3" key={k}>
                <dt className="text-slate-500">{k}</dt>
                <dd className="text-slate-900">{v}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="border border-slate-300 bg-brand-wash lg:col-span-6 lg:col-start-7">
          <div className="flex items-center justify-between border-b border-slate-300 px-6 py-4">
            <h3 className={cn(serif, "text-lg font-semibold text-brand-ink")}>
              Tuition calculator
            </h3>
            <span className="border border-amber-300 bg-amber-50 px-2 py-0.5 text-[0.65rem] font-semibold uppercase tracking-[0.1em] text-amber-800">
              Sample figures
            </span>
          </div>

          <div className="grid gap-5 px-6 py-6 sm:grid-cols-2">
            <label className="grid gap-2 sm:col-span-2">
              <span className={fieldLabel}>Course</span>
              <select
                className="h-11 rounded-[3px] border border-slate-300 bg-white px-3 text-[0.95rem] text-slate-900 outline-none focus:border-primary focus:ring-2 focus:ring-primary/15"
                onChange={(e) => {
                  if (isTrackId(e.target.value)) est.setTrackId(e.target.value);
                }}
                value={est.trackId}
              >
                {courseTracks.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.code} · {t.name}
                  </option>
                ))}
              </select>
            </label>

            <fieldset className="grid gap-2">
              <legend className={cn(fieldLabel, "mb-2")}>Display currency</legend>
              <div className="flex gap-4 text-[0.95rem]">
                {(["USD", "INR"] as const).map((c) => (
                  <label className="flex cursor-pointer items-center gap-2" key={c}>
                    <input
                      checked={est.currency === c}
                      className="size-4 accent-primary"
                      name="design-c-currency"
                      onChange={() => est.setCurrency(c)}
                      type="radio"
                    />
                    {c}
                  </label>
                ))}
              </div>
            </fieldset>

            <label className="grid gap-2">
              <span className={fieldLabel}>Rate (INR per USD)</span>
              <input
                className="h-11 rounded-[3px] border border-slate-300 bg-white px-3 font-mono text-[0.9rem] text-slate-900 outline-none focus:border-primary focus:ring-2 focus:ring-primary/15"
                inputMode="decimal"
                min="0.01"
                onChange={(e) => est.setRateInput(e.target.value)}
                step="0.01"
                type="number"
                value={est.rateInput}
              />
            </label>
          </div>

          <table className="w-full border-t border-slate-300 text-sm">
            <caption className="sr-only">Tuition calculation for {track?.name}</caption>
            <tbody className="divide-y divide-dashed divide-slate-300">
              <tr>
                <th className="px-6 py-3 text-left font-normal text-slate-600" scope="row">
                  Course tuition (USD)
                </th>
                <td className="px-6 py-3 text-right font-mono text-slate-900">
                  {est.estimate.usdLabel}
                </td>
              </tr>
              <tr>
                <th className="px-6 py-3 text-left font-normal text-slate-600" scope="row">
                  Reference exchange rate
                </th>
                <td className="px-6 py-3 text-right font-mono text-slate-900">
                  ₹{est.rate.toFixed(2)} / $1
                </td>
              </tr>
              <tr>
                <th className="px-6 py-3 text-left font-normal text-slate-600" scope="row">
                  Calculation
                </th>
                <td className="px-6 py-3 text-right font-mono text-slate-500">
                  {usdPlain} × {est.rate.toFixed(2)}
                </td>
              </tr>
            </tbody>
          </table>

          <div className="flex items-baseline justify-between gap-4 border-t-2 border-brand-ink px-6 py-5">
            <span className="text-sm font-semibold text-slate-900">
              Estimated tuition ({est.currency})
            </span>
            <span
              aria-live="polite"
              className={cn(serif, "text-[1.9rem] font-semibold leading-none text-brand-ink")}
            >
              {est.display}
            </span>
          </div>

          <div className="flex flex-col gap-4 border-t border-slate-300 px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-xs text-xs leading-5 text-slate-500">{SAMPLE_TUITION_NOTE}</p>
            <Link
              className="inline-flex h-10 shrink-0 items-center justify-center rounded-[3px] bg-primary px-5 text-sm font-semibold text-white hover:bg-primary/90"
              search={{ track: est.trackId }}
              to="/enroll"
            >
              Start application
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
