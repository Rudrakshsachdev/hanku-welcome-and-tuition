import { QueryClient } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";

import { situations } from "./option-f/data";
import { stages, toolkit } from "./option-g/data";

describe("design 6 and 7 routes", () => {
  it.each(["/design-6", "/design-7"])("matches %s", (path) => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    expect(router.matchRoutes(path).at(-1)?.routeId).toBe(path);
  });
});

describe("design 6 course picker", () => {
  it("maps each situation to a course", () => {
    expect(situations.map((s) => s.track)).toEqual(["foundations", "intro", "applied"]);
    expect(situations[0]?.prerequisites).toMatch(/No coding/);
  });
});

describe("design 7 progression map", () => {
  it("covers all tools across three stages, ending in ML 2+ readiness", () => {
    expect(stages.map((s) => s.track)).toEqual(["intro", "foundations", "applied"]);
    expect(toolkit.map((t) => t.tool)).toEqual(
      expect.arrayContaining([
        "Python",
        "pytest",
        "pylint",
        "black",
        "uv",
        "Git",
        "Linux",
        "NumPy",
        "Matplotlib",
        "Scikit-learn",
        "PyTorch",
        "Q-learning",
        "DQN",
        "Transformers",
      ]),
    );
    expect(stages[2]?.unlocks.join(" ")).toMatch(/ML 2\+/);
  });
});
