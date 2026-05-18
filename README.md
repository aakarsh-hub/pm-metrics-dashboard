# 📊 PM Metrics Dashboard

[![React](https://img.shields.io/badge/React-18-61DAFB?logo=react)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript)](https://typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-38BDF8?logo=tailwindcss)](https://tailwindcss.com)
[![Recharts](https://img.shields.io/badge/Recharts-2.12-8884d8)](https://recharts.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

> **A production-grade Product Manager analytics dashboard with cohort retention, OKR tracking, funnel analysis, and growth metrics — built for EdTech but fully adaptable.**

Product Managers waste hours in spreadsheets. This dashboard centralizes your most critical metrics — MAU, churn, LTV, NPS, cohort retention, and OKR progress — into a single, beautiful interface that updates in real time.

---

## ✨ Features

| Feature | Description |
|---|---|
| 📈 **8 Core KPIs** | MAU, DAU, NPS, Churn, ARPU, LTV, CAC, DAU/MAU ratio with MoM trends |
| 🔄 **Cohort Retention** | Color-coded retention matrix for 12 monthly cohorts |
| 🎯 **OKR Tracker** | Expandable objective cards with key result progress bars |
| 📉 **Funnel Analysis** | Multi-stage conversion funnel with drop-off rates |
| 📊 **Growth Charts** | Interactive area/bar charts for MAU, revenue, sessions |
| 🔴 **Live Indicator** | Real-time data status display |

---

## 🚀 Quick Start

```bash
git clone https://github.com/YOUR_USERNAME/pm-metrics-dashboard.git
cd pm-metrics-dashboard
npm install
npm run dev
```

Open **http://localhost:5173** — dashboard is live immediately (no API key needed, uses realistic mock data).

---

## 🏗️ Structure

```
src/
├── components/
│   ├── KPICard.tsx          # Metric card with trend indicator
│   ├── GrowthChart.tsx      # Interactive area/bar chart (Recharts)
│   ├── CohortTable.tsx      # Color-heatmap retention matrix
│   ├── OKRTracker.tsx       # Collapsible OKR accordion
│   └── FunnelChart.tsx      # Acquisition funnel visualization
├── data/
│   └── mockData.ts          # Realistic EdTech metrics data
└── App.tsx                  # Tabbed dashboard shell
```

---

## 🔌 Connecting Real Data

Replace `src/data/mockData.ts` with API calls to your analytics backend:

```typescript
// Example: fetch from your analytics API
const { data: kpis } = await fetch("/api/metrics/kpis").then(r => r.json());

// Or connect to Mixpanel, Amplitude, or PostHog via their REST APIs
const amplitude = await fetch(`https://amplitude.com/api/2/events/segmentation?...`, {
  headers: { Authorization: `Basic ${btoa(`${API_KEY}:${SECRET}`)}` }
});
```

Compatible with: **Amplitude, Mixpanel, PostHog, Segment, Google Analytics 4, Metabase, Redash**

---

## 📸 Dashboard Sections

### Overview
KPI cards with MoM changes + interactive growth chart (toggle MAU / New Users / Revenue / Sessions between area and bar views).

### Cohort Analysis
12-month retention heatmap — darker = better retention. Identify when users churn and what interventions work.

### OKR Tracker
Q1 2025 objectives with real-time key result progress. Status badges: On Track / At Risk / Behind.

### Funnel
Visitor → Signup → Onboarded → First Lesson → D7 Active → Paying conversion pipeline.

---

## 🗺️ Roadmap

- [ ] Dark mode
- [ ] Date range picker with real API integration
- [ ] CSV/PDF export
- [ ] Slack/email alerting on metric drops
- [ ] A/B test results panel
- [ ] Custom dashboard builder (drag-and-drop)

---

## 📄 License

MIT License — see [LICENSE](LICENSE)
