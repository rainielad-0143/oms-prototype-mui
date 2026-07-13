// Shared domain types for the Titan app. Typed port of prototype/mock-data.js shapes.

export type Role = "employee" | "leader";

export type ThemeId = "evergreen" | "indigo" | "graphite" | "midnight";

export type ObjectiveStatus = "on-track" | "at-risk" | "completed" | "draft";

export type Trend = "up" | "down" | "flat";

export type PeerReviewStatus = "pending" | "completed";

export type TeamEvalStatus = "in-progress" | "not-started" | "finalized";

export type EvidenceSource = "GitHub" | "Backlog" | "Slack";

export type Department = {
  name: string;
  score: number;
  headcount: number;
  completion: number;
};

export type Employee = {
  id: number;
  name: string;
  initials: string;
  role: string;
  dept: string;
  score: number;
  trend: Trend;
  status: ObjectiveStatus;
};

export type Criterion = {
  text: string;
  done: boolean;
};

export type Evidence = {
  src: EvidenceSource;
  text: string;
};

export type Objective = {
  id: number;
  title: string;
  owner: string;
  ownerInitials: string;
  weight: number;
  progress: number;
  status: ObjectiveStatus;
  target: string;
  period: string;
  description: string;
  criteria: Criterion[];
  evidence: Evidence[];
};

export type PeerReview = {
  id: number;
  subject: string;
  subjectInitials: string;
  requestedBy: string;
  status: PeerReviewStatus;
  due: string;
  anonymous: boolean;
  rating?: number;
  note?: string;
};

export type ManagerSuggestion = {
  id: number;
  text: string;
  tone: "strength" | "improvement";
};

export type ManagerReview = {
  subject: string;
  subjectInitials: string;
  period: string;
  aiScore: number;
  suggestions: ManagerSuggestion[];
};

export type EvaluationHistoryEntry = {
  evaluator: string;
  period: string;
  finalScore: number;
  finalizedOn: string;
  summary: string;
  strengths: string[];
  improvements: string[];
  comments: string;
};

export type ReceivedEvaluation = EvaluationHistoryEntry & {
  evaluatorRole: string;
  status: "finalized";
  history: EvaluationHistoryEntry[];
};

export type TeamEvaluation = {
  name: string;
  initials: string;
  role: string;
  status: TeamEvalStatus;
  score: number | null;
  peerLeader?: boolean;
};

export type ScheduledEval = {
  id: number;
  subject: string;
  subjectInitials: string;
  date: string;
  time: string;
  durationMin: number;
  notes: string;
};

export type GoogleCalState = {
  connected: boolean;
  account: string;
};

export type CurrentUser = {
  name: string;
  initials: string;
  title: string;
};

export type AiProgress = {
  objective: string;
  estimate: number;
  reasons: string[];
};

export type AiFeedback = {
  strengths: string[];
  improvements: string[];
};

export type AiChatCanned = {
  match: string[];
  reply: string;
};

export type AiContent = {
  summary: string;
  progress: AiProgress;
  feedback: AiFeedback;
  reports: string[];
  chatSuggestions: string[];
  chatCanned: AiChatCanned[];
  chatFallback: string;
  employeeReports: string[];
  employeeChatSuggestions: string[];
  employeeChatCanned: AiChatCanned[];
  employeeChatFallback: string;
};

export type TrendPoint = {
  label: string;
  value: number;
};

export type DistributionBand = {
  band: string;
  count: number;
};

export type KpiTrend = {
  label: string;
  value: string;
  delta: string;
  up: boolean;
};
