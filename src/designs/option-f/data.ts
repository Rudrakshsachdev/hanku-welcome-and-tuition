/**
 * Student-facing copy for Option F ("First-time & career-switcher student guide").
 * Course topics follow the published track outlines in `@/lib/hanku-data`.
 */
import type { TrackId } from "@/designs/shared/content";

export type SituationId = "new-to-code" | "no-deep-code" | "ready-for-ml";

export type Situation = {
  id: SituationId;
  label: string;
  hint: string;
  track: TrackId;
  recommendation: string;
  prerequisites: string;
  firstSkills: string[];
  allTopics: string[];
  tools: string[];
};

export const situations: Situation[] = [
  {
    id: "new-to-code",
    label: "No coding experience yet",
    hint: "You’d like to become technical, but you’ve never written a program.",
    track: "foundations",
    recommendation:
      "Start with Foundations for AI. It assumes no coding at all and builds you up one habit at a time, from how a computer works to writing tested Python.",
    prerequisites: "None. No coding experience needed.",
    firstSkills: [
      "How computers store numbers and run instructions",
      "Writing your first Python programs",
      "Checking your own code with pytest, pylint, and black",
    ],
    allTopics: [
      "Binary and computer architecture",
      "Python",
      "Engineering habits: pytest, pylint, black, uv, Git",
      "Linux basics",
      "REST APIs and databases",
      "SSL",
      "NumPy and Matplotlib",
      "Multi-node concepts",
    ],
    tools: ["Python", "pytest", "pylint", "black", "uv", "Git", "Linux", "NumPy", "Matplotlib"],
  },
  {
    id: "no-deep-code",
    label: "Want practical AI without deep coding",
    hint: "You manage people or work in a field like healthcare or finance, and want to use AI well.",
    track: "intro",
    recommendation:
      "Start with Intro to AI. You’ll understand how AI systems learn, where they help, and how to bring them into your work, without having to code.",
    prerequisites: "None. No coding involved.",
    firstSkills: [
      "Explaining how an AI system learns, in plain language",
      "Spotting where automation would help in your own work",
      "Asking the right questions before adopting an AI tool",
    ],
    allTopics: [
      "Practical AI literacy",
      "Workflow automation",
      "Core algorithms and machine-learning concepts",
      "AI in healthcare, finance, games, and NLP",
    ],
    tools: [],
  },
  {
    id: "ready-for-ml",
    label: "Ready for hands-on ML & PyTorch",
    hint: "You already program, through Foundations or a degree, and want job-ready modelling.",
    track: "applied",
    recommendation:
      "Start with Applied Machine Learning. You’ll build and evaluate real models, from careful data analysis to neural networks, reinforcement learning, and transformers.",
    prerequisites: "Comfortable programming and basic maths, from Foundations for AI or a degree.",
    firstSkills: [
      "Exploring a dataset before you model it (EDA)",
      "Choosing between models based on real-world trade-offs",
      "Building and training neural networks in PyTorch",
    ],
    allTopics: [
      "Exploratory data analysis (EDA)",
      "Production trade-offs",
      "Neural networks with Scikit-learn and PyTorch",
      "Reinforcement learning: Q-learning and DQN",
      "Transformer architectures",
    ],
    tools: ["NumPy", "Scikit-learn", "PyTorch", "Q-learning", "DQN", "Transformers"],
  },
];

/** How a week of study turns into a verified record. Hours are a guide within the 4–6 hr range. */
export const studyFlow = [
  {
    step: "Read",
    time: "about 1 hr",
    body: "Short lessons that explain one idea at a time, with worked examples.",
  },
  {
    step: "Practise",
    time: "about 2 hrs",
    body: "Coding or written exercises. Try, get it wrong, try again. That’s the point.",
  },
  {
    step: "Submit",
    time: "about 1 hr",
    body: "Hand in the week’s lab. Automated checks tell you straight away what still needs work.",
  },
  {
    step: "Get feedback",
    time: "as it arrives",
    body: "An instructor reviews your work and explains the grade, so you know what to improve.",
  },
  {
    step: "On your transcript",
    time: "automatic",
    body: "Completed, reviewed work is added to your verified record. Nothing you didn’t earn.",
  },
];

export const studentFaqs = [
  {
    q: "I’ve never coded. Can I really do this?",
    a: "Yes. Foundations for AI has no coding prerequisites and starts with how a computer works. You build skills in small steps, and every piece of work gets feedback.",
  },
  {
    q: "How much time do I need each week?",
    a: "Plan on 4–6 hours a week. Study is self-paced, with expert instruction alongside it, so you can fit it around work or other classes.",
  },
  {
    q: "What if I get stuck?",
    a: "Instructors review your submissions and explain what to change. If you’re unsure about anything else, email info@hanku.com.",
  },
  {
    q: "What goes on my transcript?",
    a: "Each course you complete, your grade, and the tools you were signed off on, such as pytest, Git, Linux, and PyTorch. It only lists work that was actually assessed.",
  },
  {
    q: "Can I see tuition in rupees?",
    a: "Yes. Tuition is confirmed per course when you apply, and you can view it in US dollars or Indian rupees. The calculator on this page gives an estimate.",
  },
  {
    q: "Will I pay a placement fee to get a job?",
    a: "No. Once you complete Machine Learning 2+ coursework, hiring partners can contact you directly, with zero finder’s fees.",
  },
];
