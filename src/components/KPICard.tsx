import React from "react";

interface KPICardProps {
  title: string;
  value: string | number;
  change: number;
  trend: "up" | "down";
  unit?: string;
  positiveIsUp?: boolean; // false for metrics where down is good (churn, CAC)
  subtitle?: string;
}

export const KPICard: React.FC<KPICardProps> = ({
  title,
  value,
  change,
  trend,
  unit = "",
  positiveIsUp = true,
  subtitle,
}) => {
  const isPositive = positiveIsUp ? trend === "up" : trend === "down";
  const arrowUp = trend === "up";

  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
      <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">{title}</p>
      <div className="flex items-end justify-between mt-2">
        <div>
          <p className="text-2xl font-bold text-gray-900">
            {unit === "$" && unit}{typeof value === "number" ? value.toLocaleString() : value}
            {unit !== "$" && unit && <span className="text-sm font-medium text-gray-500 ml-1">{unit}</span>}
          </p>
          {subtitle && <p className="text-xs text-gray-400 mt-0.5">{subtitle}</p>}
        </div>
        <div className={`flex items-center gap-1 px-2 py-1 rounded-full text-xs font-semibold ${
          isPositive ? "bg-emerald-50 text-emerald-600" : "bg-red-50 text-red-500"
        }`}>
          <span>{arrowUp ? "↑" : "↓"}</span>
          <span>{Math.abs(change)}%</span>
        </div>
      </div>
    </div>
  );
};
