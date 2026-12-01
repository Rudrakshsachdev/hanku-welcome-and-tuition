import type { TrackId } from "@/designs/shared/content";

export type StartingPointId = "new" | "basics" | "cs";

export type StartingPoint = {
  id: StartingPointId;
  label: string;
  detail: string;
  /** Recommended first track. */
  track: TrackId;
  /** Tracks to complete, in order, from this starting point to employer matching. */
  path: TrackId[];
  /** What the learner will be able to do (concepts for Intro, which has no tooling). */
  masters: string[];
  matching: { eligible: boolean; note: string };
  /** Value sent with the enrollment form's background field. */
  background: string;
};

export const startingPoints: StartingPoint[] = [
  {
    id: "new",
    label: "New to Tech / Manager",
    detail: "I lead people or work alongside technical teams and want to understand AI.",
    track: "intro",
    path: ["intro"],
    masters: ["How AI systems learn", "Workflow automation", "Responsible adoption"],
    matching: {
      eligible: false,
      note: "Intro to AI is built for leaders, so it doesn’t lead to employer matching on its own. Continue to Foundations and Applied ML if you want to be matched.",
    },
    background: "new",
  },
  {
    id: "basics",
    label: "Know Basics / Zero AI Experience",
    detail: "I’ve written some code, but I haven’t done any AI or machine learning.",
    track: "foundations",
    path: ["foundations", "applied"],
    masters: ["Python", "Linux", "Git", "pytest", "NumPy"],
    matching: {
      eligible: true,
      note: "Eligible once you complete Machine Learning 2+ coursework, after Foundations and into Applied Machine Learning.",
    },
    background: "some",
  },
  {
    id: "cs",
    label: "CS Grad / Ready for Production ML",
    detail: "I program comfortably and have the math. I want to build real ML systems.",
    track: "applied",
    path: ["applied"],
    masters: ["PyTorch", "Scikit-learn", "NumPy", "pytest"],
    matching: {
      eligible: true,
      note: "Eligible once you complete Machine Learning 2+ coursework in Applied Machine Learning.",
    },
    background: "degree",
  },
];

export function findStartingPoint(id: StartingPointId | null) {
  return startingPoints.find((s) => s.id === id) ?? null;
}
