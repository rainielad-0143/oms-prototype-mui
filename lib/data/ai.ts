import type { AiContent } from "@/lib/types";

// AI Assistant sample content.
export const AI: AiContent = {
  summary:
    "Abdul consistently delivered assigned tasks within schedule, completed 38 pull requests, actively participated in peer reviews, and demonstrated strong collaboration through frequent code reviews and mentoring activities. Overall performance this quarter is strong and trending upward.",
  progress: {
    objective: "Improve Delivery Reliability",
    estimate: 87,
    reasons: [
      "Completed 19 of 22 assigned tasks",
      "Average completion time improved by 15%",
      "No overdue work this quarter",
    ],
  },
  feedback: {
    strengths: ["Strong collaboration", "Reliable delivery", "High code review participation"],
    improvements: ["Documentation", "Test coverage", "Response time"],
  },
  reports: [
    "Monthly Report",
    "Quarterly Report",
    "Annual Feedback",
    "Self-Assessment Draft",
    "Manager Assessment Draft",
  ],
  // Canned chat responses keyed by a matched keyword.
  chatSuggestions: [
    "Show John's accomplishments for Q2",
    "Why is John's delivery score lower this month?",
    "Summarize Abdul's GitHub activity",
    "Compare the last three quarters",
  ],
  chatCanned: [
    { match: ["john", "q2"], reply: "John Cruz in Q2: completed 14 of 22 tasks (64%), reviewed 11 PRs, and closed 8 bug tickets. Delivery dipped mid-quarter due to 5 escaped regressions. Strength: quick bug triage. Watch area: on-time delivery." },
    { match: ["why", "delivery"], reply: "John's delivery score is lower this month mainly because 3 tasks slipped past their target dates and 5 regressions escaped to production, increasing rework. Removing the rework, his throughput is roughly in line with last month." },
    { match: ["abdul", "github"], reply: "Abdul's GitHub activity: 38 pull requests merged, 43 PRs reviewed, 61 review comments, and a 96% PR approval rate. Most active in the platform and auth repositories." },
    { match: ["compare", "quarter"], reply: "Over the last three quarters Abdul's overall score moved 81 → 85 → 88. Delivery reliability and collaboration are trending up; documentation and test coverage remain the consistent improvement areas." },
  ],
  chatFallback:
    "This is a prototype AI assistant. In the full product I'd analyze objectives, GitHub, Backlog and Slack activity to answer that. Try one of the suggested questions to see a sample response.",

  // --- Employee scope: self-only. No cross-person lookups (RBAC / privacy). ---
  employeeReports: ["Self-Assessment Draft"],
  employeeChatSuggestions: [
    "Summarize my GitHub activity",
    "Explain my delivery score",
    "How am I tracking on my objective?",
    "Compare my last three quarters",
  ],
  employeeChatCanned: [
    { match: ["github"], reply: "Your GitHub activity: 38 pull requests merged, 43 PRs reviewed, 61 review comments, and a 96% PR approval rate. Most active in the platform and auth repositories." },
    { match: ["objective"], reply: "You're at ~87% on 'Improve Delivery Reliability': 19 of 22 tasks complete, average completion time down 15%, and no overdue work this quarter." },
    { match: ["track"], reply: "You're at ~87% on 'Improve Delivery Reliability': 19 of 22 tasks complete, average completion time down 15%, and no overdue work this quarter." },
    { match: ["delivery"], reply: "Your delivery score this quarter reflects 19 of 22 tasks completed on time, a 15% faster average completion, and no overdue work. It's trending upward." },
    { match: ["score"], reply: "Your delivery score this quarter reflects 19 of 22 tasks completed on time, a 15% faster average completion, and no overdue work. It's trending upward." },
    { match: ["compare", "quarter"], reply: "Over the last three quarters your overall score moved 81 → 85 → 88. Delivery reliability and collaboration are trending up; documentation and test coverage remain your improvement areas." },
  ],
  employeeChatFallback:
    "I can only see your own performance data in this workspace. Try asking about your objectives, delivery score, or GitHub activity.",
};
