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
  /** Leader(s) who evaluate this employee — OMS-managed (Admin "Assign Evaluator"). */
  evaluators?: string[];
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
  /**
   * Explicit target date (e.g. "2026-06-30"), set at creation. Falls back to
   * the half-year's period end (`periodEnd` in `objective-status.ts`) when
   * unset — see the card/detail "🎯 Target" display.
   */
  targetDate?: string;
  description: string;
  selfPercent: number;
  selfReport: string;
  managerPercent: number | null;
  managerComment: string;
  evidence: Evidence[];
  /**
   * OKR key results — measurable outcomes for this objective. Progress is
   * derived (`krProgress` in `lib/data/okr.ts`); the objective's derived
   * `managerPercent` is the average of per-KR `managerScore`s once all are
   * scored (`deriveManagerPercent`). Seeded in `objectives.ts`.
   */
  keyResults: KeyResult[];
  /** Evidence & Measurement (attached per objective; leader-managed). */
  measurement: string;
  evidenceExpected: string;
  evidenceSources: EvidenceSource[];
  evidenceNotes: string;
  /** Excludes an objective from current-period review flows (e.g. Evidence Review). */
  archived?: boolean;
  /** Weight/measurement note set at creation time (shared `ObjForm` field). Freeform, e.g. "30% · measured by PR merge rate". */
  weight: string;
  /** Where this objective's progress/evidence is measured (multi-select, e.g. GitHub/Backlog/Peer Review). Distinct from `category`. */
  focusAreas: string[];
  /** Whether the owner must attach Proof of Output before the objective can be marked 100% complete. Set at creation. */
  requiresProof: boolean;
  /** Owner-submitted proof (link or image) evidencing the result. Only rendered/collected when `requiresProof`. */
  proofs: Proof[];
};

/**
 * Owner-submitted proof of output — a link (repo/PR/doc) or an uploaded image
 * (e.g. a certificate). `image` proofs use an in-memory `URL.createObjectURL`
 * value (no backend), so they clear on reload.
 */
export type Proof = {
  kind: "link" | "image";
  value: string;
  name: string;
};

/**
 * A measurable key result on an Objective (OKR framework). Progress =
 * (current − start) / (target − start), clamped 0–100, which also handles
 * descending metrics (e.g. reduce escapes 8 → 2). `managerScore` is the
 * leader's per-KR evaluation (null until scored).
 */
export type KeyResult = {
  id: string;
  title: string;
  start: number;
  current: number;
  target: number;
  unit: string;
  managerScore: number | null;
};

export type PeerReview = {
  id: number;
  subject: string;
  subjectInitials: string;
  /**
   * Request-era field (who initiated the request). Optional as of the
   * assignment-based model — auto-generated assignments have no requester.
   * Retained until the peer-review flow migrates (Phase 04).
   */
  requestedBy?: string;
  status: PeerReviewStatus;
  due: string;
  anonymous: boolean;
  rating?: number | null;
  note?: string;
  /** Who writes the review (Peer Review page). Optional to stay additive with older records. */
  reviewer?: string;
  reviewerInitials?: string;
  wentWell?: string;
  toImprove?: string;
  /**
   * Assignment-based fields (cycle/project-driven peer review). Additive and
   * optional in Phase 01 so existing request-based consumers keep compiling;
   * Phase 04 migrates the peer-review flow onto these and removes the
   * request-era fields above.
   */
  projectId?: string;
  projectName?: string;
  cycleId?: string;
  /** Per-criterion ratings snapshot (labels frozen at submit time). */
  scores?: PeerReviewScore[];
};

/** A single rated criterion on a submitted peer review (label snapshotted). */
export type PeerReviewScore = {
  label: string;
  rating: number;
};

/** A rated criterion in the peer-review template. */
export type PeerReviewCriterion = {
  id: string;
  label: string;
  description: string;
};

/** The active peer-review template — one global set of rated criteria. */
export type PeerReviewTemplate = {
  name: string;
  criteria: PeerReviewCriterion[];
};

/** A project (mock "Central DB"). Peer review is project-driven. */
export type Project = {
  id: string;
  name: string;
  lead: string;
  active: boolean;
};

/**
 * Authoritative project-membership record. `to: null` = still a member.
 * Assignment generation reads this (not just current membership) so an
 * employee who transferred mid-cycle is reviewed in every project they were
 * part of during the cycle window. Dates are ISO (string compare is safe).
 */
export type ProjectMembership = {
  employee: string;
  projectId: string;
  from: string;
  to: string | null;
};

/**
 * An evaluation cycle (twice-yearly). `window*` bounds which memberships count;
 * `due` is the review deadline. Assignments & feedback are scoped by cycle id.
 */
export type EvalCycle = {
  id: string;
  label: string;
  period: string;
  windowStart: string;
  windowEnd: string;
  due: string;
  open: boolean;
};

/**
 * An MCP (Model Context Protocol) connector — links a third-party app so OMS
 * can pull evidence/activity automatically. Managed in Admin (leader-only).
 */
export type Connector = {
  id: string;
  name: string;
  category: string;
  status: "connected" | "disconnected";
  mcpUrl: string;
  token: string;
  tools: string[];
  lastSync: string;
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

/**
 * A single objective seeded by a template — Organization-only (templates no
 * longer carry a per-item category). Uses the same `weight`/`focusAreas`/
 * `requiresProof` fields as the shared `ObjForm` (`objective-form-fields.tsx`)
 * so template items and manually-created objectives share one shape.
 */
export type TemplateItem = {
  title: string;
  description: string;
  weight: string;
  focusAreas: string[];
  requiresProof: boolean;
};

/** Reusable objective template — Organization-only; applied to seed one or more members' objectives. */
export type ObjectiveTemplate = {
  id: number;
  name: string;
  description: string;
  items: TemplateItem[];
};
