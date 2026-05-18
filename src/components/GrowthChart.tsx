import React, { useState } from "react";
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, BarChart, Bar, Legend,
} from "recharts";
import { growthData } from "../data/mockData";

type Metric = "mau" | "newUsers" | "revenue" | "sessions";

const metricConfig: Record<Metric, { label: string; color: string; format: (v: number) => string }> = {
  mau: { label: "MAU", color: "#6366f1", format: (v) => v.toLocaleString() },
  newUsers: { label: "New Users", color: "#10b981", format: (v) => v.toLocaleString() },
  revenue: { label: "Revenue", color: "#f59e0b", format: (v) => `$${(v / 1000).toFixed(0)}K` },
  sessions: { label: "Sessions", color: "#8b5cf6", format: (v) => `${(v / 1000).toFixed(0)}K` },
};

export const GrowthChart: React.FC = () => {
  const [activeMetric, setActiveMetric] = useState<Metric>("mau");
  const [chartType, setChartType] = useState<"area" | "bar">("area");
  const { label, color, format } = metricConfig[activeMetric];

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
      <div className="flex items-center justify-between mb-5 flex-wrap gap-3">
        <div>
          <h3 className="text-base font-semibold text-gray-900">Growth Trends</h3>
          <p className="text-xs text-gray-400 mt-0.5">2024 monthly performance</p>
        </div>
        <div className="flex gap-2 flex-wrap">
          {(Object.keys(metricConfig) as Metric[]).map((m) => (
            <button
              key={m}
              onClick={() => setActiveMetric(m)}
              className={`text-xs px-3 py-1.5 rounded-full font-medium transition-colors ${
                activeMetric === m
                  ? "bg-indigo-600 text-white"
                  : "bg-gray-100 text-gray-500 hover:bg-gray-200"
              }`}
            >
              {metricConfig[m].label}
            </button>
          ))}
          <button
            onClick={() => setChartType(chartType === "area" ? "bar" : "area")}
            className="text-xs px-3 py-1.5 rounded-full bg-gray-100 text-gray-500 hover:bg-gray-200 font-medium"
          >
            {chartType === "area" ? "📊 Bar" : "📈 Area"}
          </button>
        </div>
      </div>

      <ResponsiveContainer width="100%" height={260}>
        {chartType === "area" ? (
          <AreaChart data={growthData} margin={{ top: 5, right: 5, bottom: 0, left: 0 }}>
            <defs>
              <linearGradient id="metricGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={color} stopOpacity={0.15} />
                <stop offset="95%" stopColor={color} stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
            <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#9ca3af" }} axisLine={false} tickLine={false} />
            <YAxis tickFormatter={format} tick={{ fontSize: 11, fill: "#9ca3af" }} axisLine={false} tickLine={false} />
            <Tooltip
              formatter={(value: number) => [format(value), label]}
              contentStyle={{ borderRadius: "12px", border: "1px solid #e5e7eb", boxShadow: "0 4px 12px rgba(0,0,0,0.08)" }}
            />
            <Area type="monotone" dataKey={activeMetric} stroke={color} strokeWidth={2.5}
              fill="url(#metricGradient)" dot={{ r: 3, fill: color }} activeDot={{ r: 5 }} />
          </AreaChart>
        ) : (
          <BarChart data={growthData} margin={{ top: 5, right: 5, bottom: 0, left: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" vertical={false} />
            <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#9ca3af" }} axisLine={false} tickLine={false} />
            <YAxis tickFormatter={format} tick={{ fontSize: 11, fill: "#9ca3af" }} axisLine={false} tickLine={false} />
            <Tooltip
              formatter={(value: number) => [format(value), label]}
              contentStyle={{ borderRadius: "12px", border: "1px solid #e5e7eb" }}
            />
            <Bar dataKey={activeMetric} fill={color} radius={[4, 4, 0, 0]} />
          </BarChart>
        )}
      </ResponsiveContainer>
    </div>
  );
};
