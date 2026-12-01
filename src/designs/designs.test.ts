import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { DEFAULT_USD_INR_RATE } from "@/lib/hanku-data";
import { routeTree } from "@/routeTree.gen";

import { estimateTuition, parseRate } from "./shared/use-tuition-estimate";

describe("design review routes", () => {
  it.each(["/design-1", "/design-2", "/design-3"])("matches %s", (path) => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    expect(router.matchRoutes(path).at(-1)?.routeId).toBe(path);
    expect(router.matchRoutes(path).at(-1)?.routeId).not.toBe(rootRouteId);
  });
});

describe("tuition estimate", () => {
  it("converts sample USD tuition to INR at the given rate", () => {
    const est = estimateTuition("foundations", 84.5);
    expect(est.usd).toBe(1450);
    expect(est.inr).toBe(122525);
  });

  it("falls back to the default rate for empty or invalid input", () => {
    expect(parseRate("")).toBe(DEFAULT_USD_INR_RATE);
    expect(parseRate("-3")).toBe(DEFAULT_USD_INR_RATE);
    expect(parseRate("abc")).toBe(DEFAULT_USD_INR_RATE);
    expect(parseRate("83.25")).toBe(83.25);
  });
});
