/**
 * Stage data for Option G ("Hands-on skills & course roadmap"). Topics and tools follow the
 * published track outlines in `@/lib/hanku-data`, written for students.
 */
import type { TrackId } from "@/designs/shared/content";

export type Stage = {
  n: 1 | 2 | 3;
  track: TrackId;
  forWho: string;
  practise: string;
  topics: string[];
  tools: string[];
  unlocks: string[];
};

export const stages: Stage[] = [
  {
    n: 1,
    track: "intro",
    forWho: "Beginners, managers, and non-technical learners who want practical AI literacy.",
    practise: "Case reviews, an automation proposal, and short written assessments.",
    topics: [
      "Practical AI literacy: how AI systems learn and where they work",
      "Workflow automation you can apply in your own job",
      "Core algorithms and machine-learning concepts",
      "AI in healthcare, finance, games, and NLP",
    ],
    tools: [],
    unlocks: [
      "AI literacy you can use at work straight away",
      "A clear next step: stay non-technical, or start coding in Stage 2",
    ],
  },
  {
    n: 2,
    track: "foundations",
    forWho: "Anyone starting a technical path. No coding prerequisites.",
    practise: "Graded Python problem sets, tested labs, a Linux practical, and a small deployment.",
    topics: [
      "Binary and computer architecture",
      "Python",
      "Engineering habits: pytest, pylint, black, uv, and Git",
      "Linux basics",
      "REST APIs and databases",
      "SSL",
      "NumPy and Matplotlib",
      "Multi-node concepts",
    ],
    tools: ["Python", "pytest", "pylint", "black", "uv", "Git", "Linux", "NumPy", "Matplotlib"],
    unlocks: [
      "Tool sign-offs for Python, pytest, Git, and Linux on your transcript",
      "The grounding you need for Stage 3: Applied Machine Learning",
    ],
  },
  {
    n: 3,
    track: "applied",
    forWho:
      "Learners with foundational or degree-level grounding, moving toward job-ready modelling.",
    practise:
      "Models you train and evaluate, a reinforcement-learning agent, and a transformer project.",
    topics: [
      "Exploratory data analysis (EDA)",
      "Production trade-offs",
      "Neural networks",
      "Scikit-learn",
      "PyTorch",
      "Reinforcement learning: Q-learning and DQN",
      "Transformer architectures",
    ],
    tools: ["Scikit-learn", "PyTorch", "Q-learning", "DQN", "Transformers"],
    unlocks: [
      "ML 2+ readiness: you become eligible for direct employer matching",
      "Employers hire you directly, with zero finder’s fees",
      "A verified transcript of ML work you can walk an interviewer through",
    ],
  },
];

/** Every tool in the order a student meets it, tagged with the stage that introduces it. */
export const toolkit = stages.flatMap((s) => s.tools.map((tool) => ({ tool, stage: s.n })));

export const stageStyles = {
  1: { dot: "bg-brand-blue", text: "text-[#1C6AAF]", soft: "bg-[#E8F1FA]" },
  2: { dot: "bg-brand-indigo", text: "text-brand-indigo", soft: "bg-[#ECEDF9]" },
  3: { dot: "bg-brand-purple", text: "text-brand-purple", soft: "bg-[#F1E9F7]" },
} as const;
