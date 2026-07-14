import type { Objective } from "@/lib/types";

/** The currently open half-year. Newest-first alongside `PERIODS`. */
export const PERIOD = "2026-2nd";

/** All half-years that exist, newest first. `PERIOD` is always `PERIODS[0]`. */
export const PERIODS: string[] = ["2026-2nd", "2026-1st", "2025-2nd"];

/** Org objectives are manager-assigned (cap 3); personal are self-added (cap 5). */
export const LIMITS = { organization: 3, personal: 5 } as const;

/** Per-period mission statement, keyed `"{period}|{ownerName}"`. */
export const MISSION_STATEMENTS: Record<string, string> = {
  "2026-2nd|Abdul Palala":
    "Deliver reliable, high-quality software while growing as a technical mentor on the team.",
  "2026-2nd|Andre Uy":
    "Build a highly reliable, engaged team that consistently ships on time.",
  "2026-1st|Abdul Palala":
    "Focus on shipping consistently and start picking up mentoring responsibilities.",
  "2025-2nd|Abdul Palala":
    "Establish strong fundamentals in code quality and delivery reliability.",
};

// Objectives (the heart of the app). Org objectives are assigned by the
// owner's manager (from Feedback); personal objectives are self-added (from
// My Objectives). `managerPercent: null` means "not yet evaluated" — the
// owner's self-assessment stays editable until their manager evaluates it.
export const OBJECTIVES: Objective[] = [
  // --- Current period (2026-2nd) ---
  {
    id: 101,
    title: "Improve Code Quality",
    owner: "Abdul Palala",
    ownerInitials: "AP",
    category: "organization",
    period: "2026-2nd",
    description:
      "Raise overall code quality across the platform team through reviews, tests and reduced defects.",
    selfPercent: 74,
    selfReport:
      "Reviewed 43 pull requests this quarter at a 96% approval rate and closed 12 bug tickets with none reopened. Unit test coverage is still short of the 80% target.",
    managerPercent: null,
    managerComment: "",
    evidence: [
      { src: "GitHub", text: "Reviewed 43 pull requests this quarter" },
      { src: "GitHub", text: "PR approval rate at 96%" },
      { src: "Backlog", text: "Closed 12 bug tickets, 0 reopened" },
    ],
  },
  {
    id: 102,
    title: "Improve Delivery Reliability",
    owner: "Abdul Palala",
    ownerInitials: "AP",
    category: "organization",
    period: "2026-2nd",
    description: "Deliver committed work on schedule with fewer overdue items.",
    selfPercent: 87,
    selfReport:
      "Completed 19 of 22 assigned tasks with zero overdue work this quarter and cut average completion time by 15%.",
    managerPercent: 85,
    managerComment: "Consistently on schedule with zero overdue items — great quarter.",
    evidence: [
      { src: "Backlog", text: "Completed 19 of 22 assigned tasks", curated: true },
      { src: "Backlog", text: "Average completion time improved by 15%" },
      { src: "Backlog", text: "No overdue work this quarter" },
    ],
  },
  {
    id: 103,
    title: "Strengthen Team Collaboration",
    owner: "Abdul Palala",
    ownerInitials: "AP",
    category: "personal",
    period: "2026-2nd",
    description: "Actively support the team through reviews, planning and mentoring.",
    selfPercent: 68,
    selfReport:
      "Participated in 17 planning meetings, left 61 review comments across the team, and received 5 peer recognitions. Still working on mentoring a junior engineer.",
    managerPercent: null,
    managerComment: "",
    evidence: [
      { src: "Slack", text: "Received 5 peer recognitions" },
      { src: "Backlog", text: "Participated in 17 planning meetings" },
      { src: "GitHub", text: "Left 61 review comments across the team" },
    ],
  },
  {
    id: 104,
    title: "Ship Mobile Redesign",
    owner: "Grace Lim",
    ownerInitials: "GL",
    category: "organization",
    period: "2026-2nd",
    description: "Complete and hand off the mobile app visual redesign.",
    selfPercent: 100,
    selfReport: "Design system finalized and approved; all 24 screens handed off to engineering.",
    managerPercent: 100,
    managerComment: "Excellent redesign delivery — design system approved and all screens handed off on time.",
    evidence: [
      { src: "Slack", text: "Design system approved by stakeholders", curated: true },
      { src: "GitHub", text: "24/24 screens handed to engineering" },
    ],
  },
  {
    id: 105,
    title: "Reduce Regression Escapes",
    owner: "John Cruz",
    ownerInitials: "JC",
    category: "organization",
    period: "2026-2nd",
    description: "Cut the number of regressions escaping to production.",
    selfPercent: 41,
    selfReport: "Regression suite is still in progress; 5 regressions escaped last month.",
    managerPercent: null,
    managerComment: "",
    evidence: [{ src: "Backlog", text: "5 regressions escaped last month" }],
  },
  {
    id: 106,
    title: "Adopt New Release Process",
    owner: "Maria Santos",
    ownerInitials: "MS",
    category: "organization",
    period: "2026-2nd",
    description: "Roll out the new automated release pipeline across squads.",
    selfPercent: 0,
    selfReport: "Not yet started this half-year.",
    managerPercent: null,
    managerComment: "",
    evidence: [],
  },
  // --- Leader's own (personal) objectives — owner: Andre Uy ---
  {
    id: 107,
    title: "Grow Delivery Predictability",
    owner: "Andre Uy",
    ownerInitials: "AU",
    category: "personal",
    period: "2026-2nd",
    description: "Improve the team's on-time delivery and cut milestone slippage.",
    selfPercent: 72,
    selfReport:
      "Team on-time delivery at 88% this quarter; sprint carryover trending down from 18% to 12%.",
    managerPercent: null,
    managerComment: "",
    evidence: [
      { src: "Backlog", text: "Team on-time delivery at 88% this quarter" },
      { src: "Backlog", text: "Sprint carryover trending down: 18% → 12%" },
    ],
  },
  {
    id: 108,
    title: "Strengthen Team Health",
    owner: "Andre Uy",
    ownerInitials: "AU",
    category: "personal",
    period: "2026-2nd",
    description: "Support engagement, growth, and retention across the team.",
    selfPercent: 58,
    selfReport: "1:1 cadence held with all 6 reports; latest team eNPS measured at 34, below the 40 target.",
    managerPercent: null,
    managerComment: "",
    evidence: [
      { src: "Slack", text: "1:1 cadence held with all 6 reports" },
      { src: "Backlog", text: "Latest team eNPS measured at 34" },
    ],
  },
  {
    id: 109,
    title: "Raise Engineering Quality Bar",
    owner: "Andre Uy",
    ownerInitials: "AU",
    category: "personal",
    period: "2026-2nd",
    description:
      "Drive quality practices across the team through faster reviews and fewer incidents.",
    selfPercent: 80,
    selfReport:
      "Median PR review turnaround down to 14 hours; production incidents down 23% quarter-over-quarter.",
    managerPercent: null,
    managerComment: "",
    evidence: [
      { src: "GitHub", text: "Median PR review turnaround at 14 hours" },
      { src: "Backlog", text: "Production incidents down 23% quarter-over-quarter" },
    ],
  },
  // --- History: 2026-1st (closed, fully evaluated, read-only) ---
  {
    id: 110,
    title: "Ship Q2 Reliability Improvements",
    owner: "Abdul Palala",
    ownerInitials: "AP",
    category: "organization",
    period: "2026-1st",
    description: "Reduce incident rate and improve rollback tooling ahead of Q2 launches.",
    selfPercent: 90,
    selfReport: "Shipped automated rollback tooling and kept incident rate flat through two major launches.",
    managerPercent: 88,
    managerComment: "Strong half; kept delivery steady through a busy launch schedule.",
    evidence: [],
  },
  {
    id: 111,
    title: "Mentor Junior Engineers",
    owner: "Abdul Palala",
    ownerInitials: "AP",
    category: "personal",
    period: "2026-1st",
    description: "Ramp up two junior engineers on the platform team.",
    selfPercent: 75,
    selfReport: "Held weekly pairing sessions with both juniors; one is now shipping independently.",
    managerPercent: 78,
    managerComment: "Good mentoring cadence with the two juniors — keep it up.",
    evidence: [],
  },
  {
    id: 112,
    title: "Improve Sprint Predictability",
    owner: "Andre Uy",
    ownerInitials: "AU",
    category: "personal",
    period: "2026-1st",
    description: "Reduce sprint carryover and improve estimate accuracy.",
    selfPercent: 80,
    selfReport: "Sprint carryover down to 15%; estimate accuracy improved across the team.",
    managerPercent: 82,
    managerComment: "Delivery predictability trending well this half.",
    evidence: [],
  },
  // --- History: 2025-2nd (closed, fully evaluated, read-only) ---
  {
    id: 113,
    title: "Reduce Production Incidents",
    owner: "Abdul Palala",
    ownerInitials: "AP",
    category: "organization",
    period: "2025-2nd",
    description: "Cut the rate of production incidents through better testing and monitoring.",
    selfPercent: 85,
    selfReport: "Added alerting coverage for the top 3 incident sources; incident count down significantly.",
    managerPercent: 84,
    managerComment: "Incident count down significantly — solid foundational work.",
    evidence: [],
  },
  {
    id: 114,
    title: "Grow Team Retention",
    owner: "Andre Uy",
    ownerInitials: "AU",
    category: "personal",
    period: "2025-2nd",
    description: "Improve engagement and reduce regretted attrition across the team.",
    selfPercent: 70,
    selfReport: "Ran engagement surveys and acted on the top themes; zero regretted attrition this half.",
    managerPercent: 72,
    managerComment: "Retention holding steady across the team.",
    evidence: [],
  },
];
