import type { ObjectiveTemplate } from "@/lib/types";

// Reusable objective templates for fast setup — Organization-only (leaders
// apply a template to seed a member's organization objectives for the current
// half-year; the org cap is enforced on apply). Items share the same
// weight/focusAreas/requiresProof fields as the shared ObjForm
// (`objective-form-fields.tsx`). Copied from prototype admin-oms/mock-data.js
// OBJECTIVE_TEMPLATES.
export const OBJECTIVE_TEMPLATES: ObjectiveTemplate[] = [
  {
    id: 1,
    name: "Q Engineering Baseline",
    description: "Standard quarterly objectives for an engineer.",
    items: [
      { title: "Improve Code Quality", description: "Raise code quality through reviews, tests, and fewer defects.", weight: "", focusAreas: [], requiresProof: false },
      { title: "Improve Delivery Reliability", description: "Deliver committed work on schedule with fewer overdue items.", weight: "", focusAreas: [], requiresProof: false },
      { title: "Raise Unit Test Coverage", description: "Move unit test coverage toward the team target.", weight: "", focusAreas: [], requiresProof: false },
    ],
  },
  {
    id: 2,
    name: "Annual IC Track",
    description: "Yearly growth objectives for an individual contributor.",
    items: [
      { title: "Own a Major Feature End-to-End", description: "Lead delivery of a significant feature from design to release.", weight: "", focusAreas: [], requiresProof: false },
      { title: "Grow a Technical Specialty", description: "Deepen expertise in a chosen area (infra, performance, security).", weight: "", focusAreas: [], requiresProof: false },
      { title: "Mentor a Teammate", description: "Support a colleague's growth via pairing and reviews.", weight: "", focusAreas: [], requiresProof: false },
    ],
  },
  {
    id: 3,
    name: "New Hire Ramp (90-day)",
    description: "Onboarding objectives for a new team member.",
    items: [
      { title: "Complete Onboarding & First Delivery", description: "Finish onboarding and ship a first scoped task.", weight: "", focusAreas: [], requiresProof: false },
      { title: "Learn the Codebase & Tooling", description: "Build working knowledge of the stack, CI, and workflows.", weight: "", focusAreas: [], requiresProof: false },
    ],
  },
];
