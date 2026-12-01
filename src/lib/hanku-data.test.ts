import { describe, expect, it } from "vitest";

import { convertUsdToInr, DEFAULT_USD_INR_RATE } from "@/lib/hanku-data";

describe("Hanku tuition conversion", () => {
  it("uses the supplied rate of 84.50 INR per USD", () => {
    expect(DEFAULT_USD_INR_RATE).toBe(84.5);
    expect(convertUsdToInr(1000)).toBe(84500);
  });
});