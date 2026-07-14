import type { ObjectiveTemplate } from "@/lib/types";

// Reusable objective templates (quarterly / annual) for fast setup. Leaders
// apply a template to seed a member's objectives for the current half-year;
// caps (org 3 / personal 5) are enforced on apply. Copied from prototype
// admin-oms/mock-data.js OBJECTIVE_TEMPLATES.
export const OBJECTIVE_TEMPLATES: ObjectiveTemplate[] = [
  {
    id: 1,
    name: "Q Engineering Baseline",
    cadence: "Quarterly",
    description: "Standard quarterly objectives for an engineer.",
    items: [
      { category: "organization", title: "Improve Code Quality", description: "Raise code quality through reviews, tests, and fewer defects." },
      { category: "organization", title: "Improve Delivery Reliability", description: "Deliver committed work on schedule with fewer overdue items." },
      { category: "personal", title: "Raise Unit Test Coverage", description: "Move unit test coverage toward the team target." },
    ],
  },
  {
    id: 2,
    name: "Annual IC Track",
    cadence: "Annual",
    description: "Yearly growth objectives for an individual contributor.",
    items: [
      { category: "organization", title: "Own a Major Feature End-to-End", description: "Lead delivery of a significant feature from design to release." },
      { category: "personal", title: "Grow a Technical Specialty", description: "Deepen expertise in a chosen area (infra, performance, security)." },
      { category: "personal", title: "Mentor a Teammate", description: "Support a colleague's growth via pairing and reviews." },
    ],
  },
  {
    id: 3,
    name: "New Hire Ramp (90-day)",
    cadence: "Quarterly",
    description: "Onboarding objectives for a new team member.",
    items: [
      { category: "organization", title: "Complete Onboarding & First Delivery", description: "Finish onboarding and ship a first scoped task." },
      { category: "personal", title: "Learn the Codebase & Tooling", description: "Build working knowledge of the stack, CI, and workflows." },
    ],
  },
];
