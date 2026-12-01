import { useState } from "react";

import { convertUsdToInr, DEFAULT_USD_INR_RATE, formatCurrency } from "@/lib/hanku-data";

import { sampleTuitionUsd, type TrackId } from "./content";

export type Currency = "USD" | "INR";

/** Parses the editable exchange rate, falling back to the site default when it's not usable. */
export function parseRate(value: string) {
  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : DEFAULT_USD_INR_RATE;
}

export function estimateTuition(trackId: TrackId, rate: number) {
  const usd = sampleTuitionUsd[trackId];
  const inr = convertUsdToInr(usd, rate);
  return {
    usd,
    inr,
    usdLabel: formatCurrency(usd, "USD"),
    inrLabel: formatCurrency(inr, "INR"),
  };
}

/** State + derived numbers for the USD/INR tuition estimators used by every design option. */
export function useTuitionEstimate(initialTrack: TrackId = "foundations") {
  const [trackId, setTrackId] = useState<TrackId>(initialTrack);
  const [currency, setCurrency] = useState<Currency>("USD");
  const [rateInput, setRateInput] = useState(String(DEFAULT_USD_INR_RATE));

  const rate = parseRate(rateInput);
  const estimate = estimateTuition(trackId, rate);

  return {
    trackId,
    setTrackId,
    currency,
    setCurrency,
    rateInput,
    setRateInput,
    rate,
    estimate,
    display: currency === "USD" ? estimate.usdLabel : estimate.inrLabel,
    /** Same course priced in the other currency, for a secondary line. */
    alternate: currency === "USD" ? estimate.inrLabel : estimate.usdLabel,
  };
}
