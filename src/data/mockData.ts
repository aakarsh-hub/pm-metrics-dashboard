// Mock data for PM Metrics Dashboard
// Replace with real API calls in production

export const kpiData = {
  mau: { value: 124500, change: 12.4, trend: "up" as const },
  dau: { value: 34200, change: 8.1, trend: "up" as const },
  dauMauRatio: { value: 27.5, change: -1.2, trend: "down" as const },
  nps: { value: 67, change: 5, trend: "up" as const },
  churnRate: { value: 2.3, change: -0.4, trend: "up" as const }, // down is good
  arpu: { value: 48.5, change: 6.8, trend: "up" as const },
  ltv: { value: 890, change: 11.2, trend: "up" as const },
  cac: { value: 145, change: -3.1, trend: "up" as const }, // down is good
};

export const retentionCohorts = [
  {
    cohort: "Jan 2024", size: 1240,
    retention: [100, 68, 52, 44, 39, 35, 32, 30, 28, 27, 26, 25],
  },
  {
    cohort: "Feb 2024", size: 1580,
    retention: [100, 71, 55, 47, 42, 38, 35, 33, 31, 29, 28, null],
  },
  {
    cohort: "Mar 2024", size: 2100,
    retention: [100, 74, 58, 50, 45, 41, 38, 36, 34, 32, null, null],
  },
  {
    cohort: "Apr 2024", size: 1890,
    retention: [100, 72, 56, 48, 43, 39, 36, 34, 32, null, null, null],
  },
  {
    cohort: "May 2024", size: 2340,
    retention: [100, 76, 61, 53, 47, 43, 40, 38, null, null, null, null],
  },
  {
    cohort: "Jun 2024", size: 2780,
    retention: [100, 78, 63, 55, 49, 44, 41, null, null, null, null, null],
  },
  {
    cohort: "Jul 2024", size: 3100,
    retention: [100, 80, 65, 57, 51, 46, null, null, null, null, null, null],
  },
  {
    cohort: "Aug 2024", size: 3450,
    retention: [100, 82, 67, 58, 52, null, null, null, null, null, null, null],
  },
  {
    cohort: "Sep 2024", size: 3890,
    retention: [100, 83, 68, 60, null, null, null, null, null, null, null, null],
  },
  {
    cohort: "Oct 2024", size: 4200,
    retention: [100, 85, 70, null, null, null, null, null, null, null, null, null],
  },
  {
    cohort: "Nov 2024", size: 4780,
    retention: [100, 86, null, null, null, null, null, null, null, null, null, null],
  },
  {
    cohort: "Dec 2024", size: 5200,
    retention: [100, null, null, null, null, null, null, null, null, null, null, null],
  },
];

export const growthData = Array.from({ length: 12 }, (_, i) => ({
  month: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][i],
  mau: Math.round(80000 + i * 4000 + Math.random() * 3000),
  newUsers: Math.round(8000 + i * 600 + Math.random() * 1000),
  revenue: Math.round(3800000 + i * 200000 + Math.random() * 150000),
  sessions: Math.round(450000 + i * 25000 + Math.random() * 20000),
}));

export const featureAdoption = [
  { feature: "AI Lesson Generator", adoption: 78, satisfaction: 4.6, dau: 26600 },
  { feature: "Adaptive Quiz", adoption: 65, satisfaction: 4.4, dau: 22230 },
  { feature: "Progress Dashboard", adoption: 54, satisfaction: 4.2, dau: 18468 },
  { feature: "Learning Path", adoption: 42, satisfaction: 4.5, dau: 14364 },
  { feature: "Parent Reports", adoption: 31, satisfaction: 4.1, dau: 10602 },
  { feature: "Flashcards", adoption: 28, satisfaction: 3.9, dau: 9576 },
  { feature: "Study Streaks", adoption: 71, satisfaction: 4.7, dau: 24282 },
];

export const okrData = [
  {
    objective: "Grow Active Learner Base",
    owner: "Growth Team",
    quarter: "Q1 2025",
    progress: 72,
    status: "on_track" as const,
    keyResults: [
      { kr: "Reach 150K MAU", target: 150000, current: 124500, unit: "users", progress: 83 },
      { kr: "Improve D7 retention to 45%", target: 45, current: 39, unit: "%", progress: 87 },
      { kr: "Launch in 3 new markets", target: 3, current: 2, unit: "markets", progress: 67 },
    ],
  },
  {
    objective: "Increase Revenue per User",
    owner: "Product & Monetization",
    quarter: "Q1 2025",
    progress: 58,
    status: "at_risk" as const,
    keyResults: [
      { kr: "Grow ARPU to $55", target: 55, current: 48.5, unit: "$", progress: 88 },
      { kr: "Reduce churn to 1.8%", target: 1.8, current: 2.3, unit: "%", progress: 44 },
      { kr: "Launch premium tier", target: 1, current: 0, unit: "launch", progress: 42 },
    ],
  },
  {
    objective: "Build World-Class AI Tutoring",
    owner: "AI & Engineering",
    quarter: "Q1 2025",
    progress: 88,
    status: "on_track" as const,
    keyResults: [
      { kr: "NPS > 70", target: 70, current: 67, unit: "score", progress: 96 },
      { kr: "AI lesson satisfaction > 4.5", target: 4.5, current: 4.6, unit: "stars", progress: 100 },
      { kr: "P95 latency < 2s", target: 2, current: 1.8, unit: "seconds", progress: 90 },
    ],
  },
  {
    objective: "Scale Operations Efficiently",
    owner: "Operations",
    quarter: "Q1 2025",
    progress: 45,
    status: "behind" as const,
    keyResults: [
      { kr: "CAC < $120", target: 120, current: 145, unit: "$", progress: 48 },
      { kr: "Support tickets < 2% of MAU", target: 2, current: 3.1, unit: "%", progress: 42 },
    ],
  },
];

export const funnelData = [
  { stage: "Visitors", count: 485000, convRate: 100 },
  { stage: "Sign-ups", count: 52300, convRate: 10.8 },
  { stage: "Onboarded", count: 38900, convRate: 74.4 },
  { stage: "First Lesson", count: 29200, convRate: 75.1 },
  { stage: "Day 7 Active", count: 11400, convRate: 39.0 },
  { stage: "Paying", count: 5100, convRate: 44.7 },
];
