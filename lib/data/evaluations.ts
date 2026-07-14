import type { GoogleCalState, PeerReview, ScheduledEval, TeamMember } from "@/lib/types";

// Peer reviews. Each request pairs a reviewer with a subject.
//   reviewer     = who writes the review        subject   = who is reviewed
//   requestedBy  = who initiated the request     anonymous = hide reviewer from the subject
//   pending items are awaiting the reviewer; completed carry rating + written feedback.
export const PEER_REVIEWS: PeerReview[] = [
  // --- Abdul Palala is the reviewer (his "To Review") ---
  { id: 301, subject: "Maria Santos", subjectInitials: "MS", reviewer: "Abdul Palala", reviewerInitials: "AP", requestedBy: "Andre Uy", status: "pending", due: "2026-07-18", anonymous: false },
  { id: 302, subject: "John Cruz", subjectInitials: "JC", reviewer: "Abdul Palala", reviewerInitials: "AP", requestedBy: "Andre Uy", status: "pending", due: "2026-07-22", anonymous: true },
  { id: 303, subject: "Lisa Tan", subjectInitials: "LT", reviewer: "Abdul Palala", reviewerInitials: "AP", requestedBy: "Self", status: "completed", due: "2026-07-05", anonymous: false, rating: 4, wentWell: "Sharp eye for edge cases; test plans are thorough.", toImprove: "Share test plans earlier in the sprint." },
  // --- Abdul Palala is the subject (his "About Me") ---
  { id: 304, subject: "Abdul Palala", subjectInitials: "AP", reviewer: "Maria Santos", reviewerInitials: "MS", requestedBy: "Andre Uy", status: "completed", due: "2026-06-28", anonymous: false, rating: 5, wentWell: "Reliable delivery and consistently strong code reviews.", toImprove: "Could document key decisions a bit more." },
  { id: 305, subject: "Abdul Palala", subjectInitials: "AP", reviewer: "Grace Lim", reviewerInitials: "GL", requestedBy: "Andre Uy", status: "completed", due: "2026-06-30", anonymous: true, rating: 4, wentWell: "Very responsive in cross-team work.", toImprove: "Occasionally over-commits on scope." },
  // --- Andre Uy is the reviewer (his "To Review") ---
  { id: 306, subject: "Grace Lim", subjectInitials: "GL", reviewer: "Andre Uy", reviewerInitials: "AU", requestedBy: "Self", status: "pending", due: "2026-07-19", anonymous: false },
  { id: 307, subject: "Kevin Reyes", subjectInitials: "KR", reviewer: "Andre Uy", reviewerInitials: "AU", requestedBy: "Andre Uy", status: "completed", due: "2026-07-01", anonymous: false, rating: 3, wentWell: "Solid, dependable individual contributions.", toImprove: "More proactive communication with the team." },
  // --- Andre Uy is the subject (his "About Me") ---
  { id: 308, subject: "Andre Uy", subjectInitials: "AU", reviewer: "Maria Santos", reviewerInitials: "MS", requestedBy: "Self", status: "completed", due: "2026-06-25", anonymous: true, rating: 5, wentWell: "Clear direction and unblocks the team fast.", toImprove: "Delegate more of the smaller decisions." },
  // --- Abdul requested a peer review of Maria (his "My Requests") ---
  { id: 309, subject: "Maria Santos", subjectInitials: "MS", reviewer: "John Cruz", reviewerInitials: "JC", requestedBy: "Abdul Palala", status: "pending", due: "2026-07-21", anonymous: false },
];

// Subjects a Leader can give feedback to (team + peer leaders). Evaluation
// state (evaluated/pending counts) is derived live from their objectives —
// this roster is just "who", not "how evaluated".
export const TEAM_ROSTER: TeamMember[] = [
  { name: "Abdul Palala", initials: "AP", role: "Software Engineer" },
  { name: "Maria Santos", initials: "MS", role: "Senior Engineer" },
  { name: "John Cruz", initials: "JC", role: "Software Engineer" },
  { name: "Grace Lim", initials: "GL", role: "Product Designer" },
  { name: "Nadia Rahman", initials: "NR", role: "Product Leader", peerLeader: true },
];

// Leader-scheduled evaluations (calendar feature). Mutated in-session on schedule/remove.
export const SCHEDULED_EVALUATIONS: ScheduledEval[] = [
  { id: 301, subject: "Maria Santos", subjectInitials: "MS", date: "2026-07-15", time: "09:00", durationMin: 30, notes: "Half-year performance feedback" },
  { id: 302, subject: "John Cruz", subjectInitials: "JC", date: "2026-07-18", time: "14:00", durationMin: 30, notes: "Half-year performance feedback" },
];

// Mocked Google Calendar connection state (no real OAuth in the prototype).
export const GOOGLE_CAL: GoogleCalState = {
  connected: false,
  account: "andre.uy@company.com",
};
