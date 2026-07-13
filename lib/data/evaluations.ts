import type { GoogleCalState, PeerReview, ScheduledEval, TeamMember } from "@/lib/types";

// Peer review requests + history.
export const PEER_REVIEWS: PeerReview[] = [
  { id: 201, subject: "Maria Santos", subjectInitials: "MS", requestedBy: "Andre Uy", status: "pending", due: "2026-07-18", anonymous: false },
  { id: 202, subject: "Kevin Reyes", subjectInitials: "KR", requestedBy: "Andre Uy", status: "pending", due: "2026-07-20", anonymous: true },
  { id: 203, subject: "Lisa Tan", subjectInitials: "LT", requestedBy: "Self", status: "completed", due: "2026-07-05", anonymous: false, rating: 4, note: "Great attention to edge cases; could share test plans earlier." },
  { id: 204, subject: "Grace Lim", subjectInitials: "GL", requestedBy: "Andre Uy", status: "completed", due: "2026-06-28", anonymous: true, rating: 5, note: "Exceptional design leadership this quarter." },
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
