export const DEFAULT_USD_INR_RATE = 84.5;

export type TrackId = "intro" | "foundations" | "applied";

export type CourseTrack = {
  id: TrackId;
  code: string;
  name: string;
  audience: string;
  prerequisite: string;
  overview: string;
  topics: string[];
  tuitionUsd: number | null;
};

export const courseTracks: CourseTrack[] = [
  {
    id: "intro",
    code: "01",
    name: "Intro to AI",
    audience: "Non-technical leaders, managers, and domain specialists",
    prerequisite: "No coding prerequisites",
    overview:
      "Build practical AI literacy, explore workflow automation, and understand foundational machine-learning and algorithm concepts across healthcare, finance, games, and language technology.",
    topics: [
      "How AI systems learn and where they work",
      "Workflow automation and responsible adoption",
      "Foundational algorithms and machine-learning concepts",
      "Applications in healthcare, finance, games, and NLP",
    ],
    tuitionUsd: null,
  },
  {
    id: "foundations",
    code: "02",
    name: "Foundations for AI",
    audience: "Learners beginning a technical path into AI engineering",
    prerequisite: "No coding prerequisites",
    overview:
      "Move from binary and computer architecture through Python, engineering practice, Linux, APIs, databases, and the scientific Python stack.",
    topics: [
      "Binary, computer architecture, and Python",
      "pytest, pylint, black, uv, and Git",
      "Linux administration, REST APIs, and databases",
      "SSL, NumPy, Matplotlib, and multi-node deployment",
    ],
    tuitionUsd: null,
  },
  {
    id: "applied",
    code: "03",
    name: "Applied Machine Learning",
    audience: "Learners with foundational or degree-level grounding",
    prerequisite: "Foundational programming and mathematics",
    overview:
      "Study the decisions behind production ML, then build and evaluate classical, deep-learning, reinforcement-learning, and transformer systems.",
    topics: [
      "Exploratory data analysis and production trade-offs",
      "Neural networks with Scikit-learn and PyTorch",
      "Q-learning, DQN, and reinforcement learning",
      "Transformer architectures and applied projects",
    ],
    tuitionUsd: null,
  },
];

export function convertUsdToInr(usd: number, rate = DEFAULT_USD_INR_RATE) {
  return Math.round(usd * rate * 100) / 100;
}

export function formatCurrency(amount: number, currency: "USD" | "INR") {
  return new Intl.NumberFormat(currency === "INR" ? "en-IN" : "en-US", {
    style: "currency",
    currency,
    maximumFractionDigits: 2,
  }).format(amount);
}

export function saveLocalSubmission(key: string, values: Record<string, string>) {
  const existing = window.localStorage.getItem(key);
  let submissions: unknown = [];

  if (existing) {
    try {
      submissions = JSON.parse(existing) as unknown;
    } catch {
      submissions = [];
    }
  }

  const safeSubmissions = Array.isArray(submissions) ? submissions : [];
  window.localStorage.setItem(
    key,
    JSON.stringify([...safeSubmissions, { ...values, submittedAt: new Date().toISOString() }]),
  );
}