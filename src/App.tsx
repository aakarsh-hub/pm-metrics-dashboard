import React, { useState } from "react";
import { KPICard } from "./components/KPICard";
import { GrowthChart } from "./components/GrowthChart";
import { CohortTable } from "./components/CohortTable";
import { OKRTracker } from "./components/OKRTracker";
import { FunnelChart } from "./components/FunnelChart";
import { kpiData } from "./data/mockData";

type Tab = "overview" | "cohorts" | "okrs" | "funnel";

const tabs: { id: Tab; label: string; icon: string }[] = [
  { id: "overview", label: "Overview", icon: "📊" },
  { id: "cohorts", label: "Cohort Analysis", icon: "🔄" },
  { id: "okrs", label: "OKRs", icon: "🎯" },
  { id: "funnel", label: "Funnel", icon: "📉" },
];

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>("overview");
  const [period, setPeriod] = useState("Dec 2024");

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      {/* Header */}
      <header className="bg-white border-b border-gray-100 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
              <span className="text-white text-sm font-bold">PM</span>
            </div>
            <div>
              <h1 className="text-sm font-bold text-gray-900">PM Metrics Dashboard</h1>
              <p className="text-xs text-gray-400">EdTech Platform · Product Analytics</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <select
              value={period}
              onChange={(e) => setPeriod(e.target.value)}
              className="text-xs border border-gray-200 rounded-lg px-3 py-1.5 text-gray-600 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              {["Oct 2024", "Nov 2024", "Dec 2024"].map((p) => (
                <option key={p}>{p}</option>
              ))}
            </select>
            <div className="flex items-center gap-1.5 bg-emerald-50 text-emerald-600 px-3 py-1.5 rounded-full">
              <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
              <span className="text-xs font-medium">Live</span>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="max-w-7xl mx-auto px-6 flex gap-1 pb-0">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-1.5 px-4 py-2.5 text-xs font-medium border-b-2 transition-colors ${
                activeTab === tab.id
                  ? "border-indigo-600 text-indigo-600"
                  : "border-transparent text-gray-500 hover:text-gray-700"
              }`}
            >
              <span>{tab.icon}</span>
              {tab.label}
            </button>
          ))}
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-6">
        {activeTab === "overview" && (
          <div className="space-y-6">
            {/* KPI Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <KPICard title="Monthly Active Users" value={kpiData.mau.value}
                change={kpiData.mau.change} trend={kpiData.mau.trend} subtitle="vs last month" />
              <KPICard title="Daily Active Users" value={kpiData.dau.value}
                change={kpiData.dau.change} trend={kpiData.dau.trend} subtitle="30d avg" />
              <KPICard title="Net Promoter Score" value={kpiData.nps.value}
                change={kpiData.nps.change} trend={kpiData.nps.trend} subtitle="Industry avg: 44" />
              <KPICard title="Churn Rate" value={kpiData.churnRate.value} unit="%"
                change={kpiData.churnRate.change} trend={kpiData.churnRate.trend}
                positiveIsUp={false} subtitle="Monthly" />
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <KPICard title="ARPU" value={kpiData.arpu.value} unit="$"
                change={kpiData.arpu.change} trend={kpiData.arpu.trend} subtitle="Monthly" />
              <KPICard title="LTV" value={kpiData.ltv.value} unit="$"
                change={kpiData.ltv.change} trend={kpiData.ltv.trend} subtitle="Predicted 12mo" />
              <KPICard title="CAC" value={kpiData.cac.value} unit="$"
                change={kpiData.cac.change} trend={kpiData.cac.trend}
                positiveIsUp={false} subtitle="Blended" />
              <KPICard title="DAU/MAU Ratio" value={`${kpiData.dauMauRatio.value}%`}
                change={kpiData.dauMauRatio.change} trend={kpiData.dauMauRatio.trend} subtitle="Stickiness" />
            </div>
            <GrowthChart />
          </div>
        )}

        {activeTab === "cohorts" && <CohortTable />}
        {activeTab === "okrs" && <OKRTracker />}
        {activeTab === "funnel" && <FunnelChart />}
      </main>
    </div>
  );
}
