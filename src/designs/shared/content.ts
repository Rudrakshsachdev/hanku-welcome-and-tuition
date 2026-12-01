/**
 * Content shared by the three design-review options (/design-1, /design-2, /design-3).
 *
 * Course data comes from the live site (`@/lib/hanku-data`) so every option shows the same
 * real curriculum. Everything else here is copy for the review pages only.
 */
import { courseTracks, type CourseTrack, type TrackId } from "@/lib/hanku-data";

export { courseTracks, type CourseTrack, type TrackId };

/** In-page anchors every design uses, so nav labels behave the same across options. */
export const sectionIds = {
  courses: "courses",
  learners: "job-seekers",
  hiring: "hiring-partners",
  about: "about",
  enroll: "enroll",
} as const;

export const navLinks = [
  { label: "Courses", href: `#${sectionIds.courses}` },
  { label: "For Job Seekers", href: `#${sectionIds.learners}` },
  { label: "Hiring Partners", href: `#${sectionIds.hiring}` },
  { label: "About", href: `#${sectionIds.about}` },
] as const;

export const contact = {
  street: "75 Valley Stream Parkway",
  cityLine: "Malvern, PA 19355",
  email: "info@hanku.com",
  phone: "484-354-2985",
  phoneHref: "tel:+14843542985",
} as const;

/**
 * SAMPLE tuition for design review only. Hanku has not published per-course tuition
 * (`tuitionUsd` is null in hanku-data.ts), so every estimator labels these as samples.
 * Replace with confirmed figures before any of these designs ship.
 */
export const sampleTuitionUsd: Record<TrackId, number> = {
  intro: 490,
  foundations: 1450,
  applied: 1950,
};

export const SAMPLE_TUITION_NOTE =
  "Sample figures for design review. Hanku confirms tuition for each course when you apply.";

export const learnerValueProps = [
  {
    title: "Start where you are",
    body: "Intro to AI and Foundations for AI assume no coding. Applied Machine Learning picks up from programming and basic math.",
  },
  {
    title: "Proof, not claims",
    body: "Your transcript lists the courses you finished, your grades, and the tools you were signed off on: pytest, Git, Linux, PyTorch.",
  },
  {
    title: "A direct line to employers",
    body: "Hiring partners review your graded work and contact you directly. No recruiter in the middle.",
  },
] as const;

export const partnerValueProps = [
  {
    title: "Zero finder’s fees",
    body: "Hire candidates directly. Hanku does not charge a placement or finder’s fee.",
  },
  {
    title: "Inspect the work",
    body: "Review graded modules, assessments, and test results before the first interview.",
  },
  {
    title: "ML 2+ candidates",
    body: "Introductions come from learners who have completed Machine Learning 2+ coursework.",
  },
] as const;

export const hiringSteps = [
  {
    title: "Share the role",
    body: "Tell us the technical stack, responsibilities, and timeline for your team.",
  },
  {
    title: "Meet matched candidates",
    body: "We introduce learners who have completed Machine Learning 2+ coursework.",
  },
  {
    title: "Review verified work",
    body: "Inspect graded modules, assessments, and test results before interviewing.",
  },
  {
    title: "Hire directly",
    body: "Make an offer directly to the candidate. Hanku charges zero finder’s fees.",
  },
] as const;

export const faqs = [
  {
    q: "Do I need to know how to code?",
    a: "Not for Intro to AI or Foundations for AI. Both start from zero. Applied Machine Learning assumes you’re comfortable with programming and basic math, either from Foundations for AI or from a degree.",
  },
  {
    q: "How much time does it take each week?",
    a: "Plan on 4–6 hours a week. Study is self-paced, with expert instruction alongside it.",
  },
  {
    q: "What goes on my transcript?",
    a: "Each course you complete, the grade you earned, and the tools you’ve been signed off on, such as pytest, Git, and PyTorch. Everything on it comes from assessed work.",
  },
  {
    q: "What do employers pay?",
    a: "There’s no finder’s fee. Employers hire candidates directly.",
  },
] as const;

/**
 * Sample transcript rows for assessment previews. Illustrative of the format only;
 * not a real learner's record.
 */
export type AssessmentRow = {
  id: string;
  track: TrackId;
  module: string;
  tool: string;
  assessment: string;
  result: string;
  status: "verified" | "in-review";
  detail: string;
};

export const sampleAssessments: AssessmentRow[] = [
  {
    id: "in-1",
    track: "intro",
    module: "How AI systems learn",
    tool: "—",
    assessment: "Written case review",
    result: "A",
    status: "verified",
    detail: "Instructor-graded analysis of an ML deployment in healthcare triage.",
  },
  {
    id: "in-2",
    track: "intro",
    module: "Workflow automation",
    tool: "—",
    assessment: "Automation proposal",
    result: "A−",
    status: "verified",
    detail: "Scoped an automation for a finance back-office process, with risks noted.",
  },
  {
    id: "fd-1",
    track: "foundations",
    module: "Python fundamentals",
    tool: "Python",
    assessment: "Graded problem set",
    result: "96%",
    status: "verified",
    detail: "Auto-graded set, then reviewed by an instructor for style and structure.",
  },
  {
    id: "fd-2",
    track: "foundations",
    module: "Engineering practice",
    tool: "pytest",
    assessment: "Test suite",
    result: "24 / 24 passing",
    status: "verified",
    detail: "Learner-written tests run against a hidden reference implementation.",
  },
  {
    id: "fd-3",
    track: "foundations",
    module: "Version control",
    tool: "Git",
    assessment: "Branch + PR review",
    result: "Signed off",
    status: "verified",
    detail: "Feature branch, rebased history, and an instructor-reviewed pull request.",
  },
  {
    id: "fd-4",
    track: "foundations",
    module: "Linux administration",
    tool: "Linux",
    assessment: "Practical exam",
    result: "Signed off",
    status: "verified",
    detail: "Users, permissions, services, and logs on a provisioned VM.",
  },
  {
    id: "fd-5",
    track: "foundations",
    module: "Scientific Python",
    tool: "NumPy",
    assessment: "Notebook assignment",
    result: "In review",
    status: "in-review",
    detail: "Vectorised data cleaning task awaiting instructor review.",
  },
  {
    id: "ap-1",
    track: "applied",
    module: "Neural networks",
    tool: "PyTorch",
    assessment: "Model build + eval",
    result: "91%",
    status: "verified",
    detail: "Trained and evaluated a classifier; graded on method, not only accuracy.",
  },
  {
    id: "ap-2",
    track: "applied",
    module: "Reinforcement learning",
    tool: "PyTorch",
    assessment: "DQN project",
    result: "88%",
    status: "verified",
    detail: "Q-learning baseline and DQN agent, with a written comparison.",
  },
  {
    id: "ap-3",
    track: "applied",
    module: "Transformers",
    tool: "PyTorch",
    assessment: "Capstone",
    result: "In review",
    status: "in-review",
    detail: "Applied transformer project with tests and a short design write-up.",
  },
];
