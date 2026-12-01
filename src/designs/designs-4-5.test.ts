import { QueryClient } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";

import { chapterAt, formatTime, LAB_DURATION } from "./option-d/lab-state";
import { findStartingPoint, startingPoints } from "./option-e/finder";

describe("design 4 and 5 routes", () => {
  it.each(["/design-4", "/design-5"])("matches %s", (path) => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    expect(router.matchRoutes(path).at(-1)?.routeId).toBe(path);
  });
});

describe("lab player chapters", () => {
  it("maps times to chapters and formats the duration tag", () => {
    expect(chapterAt(0).id).toBe(1);
    expect(chapterAt(7).id).toBe(2);
    expect(chapterAt(LAB_DURATION).id).toBe(3);
    expect(formatTime(LAB_DURATION)).toBe("0:29");
    expect(formatTime(135)).toBe("2:15");
  });
});

describe("track finder", () => {
  it("recommends one track per starting point, ending in Applied ML for matching paths", () => {
    expect(findStartingPoint("new")?.track).toBe("intro");
    expect(findStartingPoint("basics")?.track).toBe("foundations");
    expect(findStartingPoint("cs")?.track).toBe("applied");
    for (const s of startingPoints.filter((p) => p.matching.eligible)) {
      expect(s.path.at(-1)).toBe("applied");
    }
    expect(findStartingPoint(null)).toBeNull();
  });
});
