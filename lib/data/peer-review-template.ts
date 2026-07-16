import type { PeerReviewTemplate } from "@/lib/types";

// Active peer-review template — a single global set of rated criteria applied
// to every peer review. Reviewers rate each criterion 1–5; the labels are
// snapshotted onto a review when submitted. Managed in Admin / OMS in a later
// phase. Typed port of the prototype's PEER_REVIEW_TEMPLATE.
export const PEER_REVIEW_TEMPLATE: PeerReviewTemplate = {
  name: "Standard Peer Evaluation",
  criteria: [
    { id: "c1", label: "Communication", description: "Shares information clearly, listens actively, and keeps others informed." },
    { id: "c2", label: "Collaboration", description: "Works well with the team, offers help, and contributes to shared goals." },
    { id: "c3", label: "Reliability", description: "Delivers on commitments on time and can be counted on." },
    { id: "c4", label: "Quality of Work", description: "Produces accurate, thorough work that meets expectations." },
    { id: "c5", label: "Initiative", description: "Takes ownership, anticipates needs, and acts without being asked." },
  ],
};
