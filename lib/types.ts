// Shared domain types for the Titan app. Typed port of prototype/mock-data.js shapes.

export type Role = "employee" | "leader";

export type ThemeId = "evergreen" | "indigo" | "graphite" | "midnight";

export type ObjectiveStatus = "on-track" | "at-risk" | "completed" | "draft";

export type Trend = "up" | "down" | "flat";

export type PeerReviewStatus = "pending" | "completed";

export type EvidenceSource = "GitHub" | "Backlog" | "Slack" | "Manual";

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
  /** Whether the employee is selectable as a subject/reviewer (Peer Review requests). */
  active: boolean;
  /** Identity fields owned by the Central DB (read-only in Admin/OMS). */
  email?: string;
  manager?: string;
  /** OBS-managed access role — distinct from `role` (job title). */
  obsRole?: "employee" | "leader";
};

export type Evidence = {
  src: EvidenceSource;
  text: string;
  /** Whether a leader has reviewed/curated this evidence item as noteworthy. */
  curated?: boolean;
};

export type ObjectiveCategory = "organization" | "personal";

/**
 * Achievement/status are derived (`objAchieved`/`pctStatus` in
 * `lib/data/objective-status.ts`), never stored — `managerPercent` is the
 * single source of truth for whether an objective has been evaluated, which
 * also locks the owner's self-assessment (see `isSelfEditable`).
 */
export type Objective = {
  id: number;
  title: string;
  owner: string;
  ownerInitials: string;
  category: ObjectiveCategory;
  period: string;
  description: string;
  selfPercent: number;
  selfReport: string;
  managerPercent: number | null;
  managerComment: string;
  evidence: Evidence[];
  /** Excludes an objective from current-period review flows (e.g. Evidence Review). */
  archived?: boolean;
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
  /** Who writes the review (Peer Review page). Optional to stay additive with older records. */
  reviewer?: string;
  reviewerInitials?: string;
  wentWell?: string;
  toImprove?: string;
};

/** Roster of subjects a leader can give feedback to (team + peer leaders). */
export type TeamMember = {
  name: string;
  initials: string;
  role: string;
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

export type KpiScope = "employee" | "team";
export type KpiDirection = "higher" | "lower";

// Analytics KPI. `direction` "higher" = bigger is better; "lower" = smaller is better.
export type Kpi = {
  id: number;
  scope: KpiScope;
  name: string;
  definition: string;
  value: number;
  unit: string;
  target: number;
  direction: KpiDirection;
};

/**
 * Organizational department — managed in Admin/OMS. Distinct from analytics
 * `Department` (name/score/headcount/completion aggregate), which stays
 * untouched; named `OrgDepartment` to avoid colliding with it.
 */
export type OrgDepartment = {
  id: number;
  name: string;
  description: string;
  lead: string;
  active: boolean;
};

/** Team — managed in Admin/OMS. Maps to a department and holds member names. */
export type Team = {
  id: number;
  name: string;
  department: string;
  lead: string;
  members: string[];
  active: boolean;
};

export type TemplateCadence = "Quarterly" | "Annual" | "Custom";

export type TemplateItem = {
  category: ObjectiveCategory;
  title: string;
  description: string;
};

/** Reusable objective template — applied to seed one or more members' objectives. */
export type ObjectiveTemplate = {
  id: number;
  name: string;
  cadence: TemplateCadence;
  description: string;
  items: TemplateItem[];
};
