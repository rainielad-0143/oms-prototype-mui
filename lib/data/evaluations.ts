import type {
  GoogleCalState,
  ManagerReview,
  PeerReview,
  ReceivedEvaluation,
  ScheduledEval,
  TeamEvaluation,
} from "@/lib/types";

// Peer review requests + history.
export const PEER_REVIEWS: PeerReview[] = [
  { id: 201, subject: "Maria Santos", subjectInitials: "MS", requestedBy: "Andre Uy", status: "pending", due: "2026-07-18", anonymous: false },
  { id: 202, subject: "Kevin Reyes", subjectInitials: "KR", requestedBy: "Andre Uy", status: "pending", due: "2026-07-20", anonymous: true },
  { id: 203, subject: "Lisa Tan", subjectInitials: "LT", requestedBy: "Self", status: "completed", due: "2026-07-05", anonymous: false, rating: 4, note: "Great attention to edge cases; could share test plans earlier." },
  { id: 204, subject: "Grace Lim", subjectInitials: "GL", requestedBy: "Andre Uy", status: "completed", due: "2026-06-28", anonymous: true, rating: 5, note: "Exceptional design leadership this quarter." },
];

// Manager review — AI-suggested comments waiting for accept/reject.
export const MANAGER_REVIEW: ManagerReview = {
  subject: "Abdul Palala",
  subjectInitials: "AP",
  period: "Q3 2026",
  aiScore: 88,
  suggestions: [
    { id: 1, text: "Consistently delivered assigned work on schedule with no overdue items.", tone: "strength" },
    { id: 2, text: "High engagement in peer reviews — 43 PRs reviewed this quarter.", tone: "strength" },
    { id: 3, text: "Documentation coverage remains below target; recommend a focus area.", tone: "improvement" },
    { id: 4, text: "Unit test coverage at 74%, short of the 80% objective.", tone: "improvement" },
  ],
};

// Received evaluations (read-only), keyed by subject name. Each has a history[]
// of previous periods (newest-first). Employee + Leader both look theirs up.
export const RECEIVED_EVALUATIONS: Record<string, ReceivedEvaluation> = {
  "Abdul Palala": {
    evaluator: "Andre Uy",
    evaluatorRole: "Engineering Leader",
    period: "Q3 2026",
    finalScore: 88,
    status: "finalized",
    finalizedOn: "2026-07-02",
    summary: "Overall performance is strong and trending upward this quarter.",
    strengths: ["Reliable delivery", "High PR review activity", "Strong collaboration"],
    improvements: ["Documentation coverage", "Unit test coverage"],
    comments:
      "Consistently delivered on schedule with no overdue items. Focus next quarter on raising test coverage to 80%.",
    history: [
      { evaluator: "Andre Uy", period: "Q2 2026", finalScore: 85, finalizedOn: "2026-04-04", summary: "Solid quarter; delivery reliable.", strengths: ["Reliable delivery", "Good code reviews"], improvements: ["Test coverage"], comments: "Keep up the delivery consistency." },
      { evaluator: "Andre Uy", period: "Q1 2026", finalScore: 82, finalizedOn: "2026-01-08", summary: "Steady growth this quarter.", strengths: ["Collaboration"], improvements: ["Documentation", "Ownership"], comments: "Take more ownership of features end-to-end." },
      { evaluator: "Priya Nair", period: "Q4 2025", finalScore: 79, finalizedOn: "2025-10-06", summary: "Meeting expectations.", strengths: ["Willingness to learn"], improvements: ["Delivery speed"], comments: "Focus on reducing task cycle time." },
    ],
  },
  "Andre Uy": {
    evaluator: "Diana Cruz",
    evaluatorRole: "VP Engineering",
    period: "Q3 2026",
    finalScore: 91,
    status: "finalized",
    finalizedOn: "2026-07-03",
    summary: "Strong leadership; team delivery and morale trending up.",
    strengths: ["Team throughput +6%", "Clear objective setting", "Low attrition"],
    improvements: ["Cross-team visibility", "Succession planning"],
    comments: "Excellent quarter leading Engineering. Grow bench strength via a formal mentoring track.",
    history: [
      { evaluator: "Diana Cruz", period: "Q2 2026", finalScore: 89, finalizedOn: "2026-04-05", summary: "Consistent leadership.", strengths: ["Delivery predictability"], improvements: ["Cross-team visibility"], comments: "Increase visibility into roadmap tradeoffs." },
      { evaluator: "Diana Cruz", period: "Q1 2026", finalScore: 87, finalizedOn: "2026-01-09", summary: "Strong start to the year.", strengths: ["Team morale"], improvements: ["Hiring pace"], comments: "Accelerate backfill for open reqs." },
    ],
  },
};

// Subjects a Leader can evaluate (team + peer leaders). status drives the badge.
export const TEAM_EVALUATIONS: TeamEvaluation[] = [
  { name: "Abdul Palala", initials: "AP", role: "Software Engineer", status: "in-progress", score: null },
  { name: "Maria Santos", initials: "MS", role: "Senior Engineer", status: "not-started", score: null },
  { name: "John Cruz", initials: "JC", role: "Software Engineer", status: "not-started", score: null },
  { name: "Grace Lim", initials: "GL", role: "Product Designer", status: "finalized", score: 92 },
  { name: "Nadia Rahman", initials: "NR", role: "Product Leader", status: "not-started", score: null, peerLeader: true },
];

// Leader-scheduled evaluations (calendar feature). Mutated in-session on schedule/remove.
export const SCHEDULED_EVALUATIONS: ScheduledEval[] = [
  { id: 301, subject: "Maria Santos", subjectInitials: "MS", date: "2026-07-15", time: "09:00", durationMin: 30, notes: "Q3 performance feedback" },
  { id: 302, subject: "John Cruz", subjectInitials: "JC", date: "2026-07-18", time: "14:00", durationMin: 30, notes: "Q3 performance feedback" },
];

// Mocked Google Calendar connection state (no real OAuth in the prototype).
export const GOOGLE_CAL: GoogleCalState = {
  connected: false,
  account: "andre.uy@company.com",
};
