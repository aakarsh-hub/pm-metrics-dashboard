import React from "react";
import { retentionCohorts } from "../data/mockData";

const getColor = (value: number | null): string => {
  if (value === null) return "bg-gray-50 text-gray-300";
  if (value === 100) return "bg-indigo-600 text-white";
  if (value >= 70) return "bg-indigo-400 text-white";
  if (value >= 50) return "bg-indigo-200 text-indigo-900";
  if (value >= 35) return "bg-indigo-100 text-indigo-700";
  if (value >= 20) return "bg-indigo-50 text-indigo-500";
  return "bg-gray-50 text-gray-400";
};

export const CohortTable: React.FC = () => {
  const months = ["M0", "M1", "M2", "M3", "M4", "M5", "M6", "M7", "M8", "M9", "M10", "M11"];

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-base font-semibold text-gray-900">Retention Cohort Analysis</h3>
          <p className="text-xs text-gray-400 mt-0.5">% of users still active N months after signup</p>
        </div>
        <span className="text-xs bg-indigo-50 text-indigo-600 px-2 py-1 rounded-full font-medium">12 cohorts</span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-xs">
          <thead>
            <tr>
              <th className="text-left text-gray-400 font-medium py-2 pr-3 whitespace-nowrap">Cohort</th>
              <th className="text-right text-gray-400 font-medium py-2 px-2 whitespace-nowrap">Size</th>
              {months.map((m) => (
                <th key={m} className="text-center text-gray-400 font-medium py-2 px-1 w-12">{m}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {retentionCohorts.map((row) => (
              <tr key={row.cohort} className="border-t border-gray-50">
                <td className="py-1.5 pr-3 font-medium text-gray-700 whitespace-nowrap">{row.cohort}</td>
                <td className="py-1.5 px-2 text-right text-gray-500">{row.size.toLocaleString()}</td>
                {row.retention.map((val, i) => (
                  <td key={i} className="py-1.5 px-1">
                    <div className={`${getColor(val)} rounded text-center py-1 font-medium text-xs`}>
                      {val !== null ? `${val}%` : "—"}
                    </div>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex items-center gap-3 mt-4 flex-wrap">
        <span className="text-xs text-gray-400">Legend:</span>
        {[
          { label: "100%", cls: "bg-indigo-600" },
          { label: "≥70%", cls: "bg-indigo-400" },
          { label: "≥50%", cls: "bg-indigo-200" },
          { label: "≥35%", cls: "bg-indigo-100" },
          { label: "<35%", cls: "bg-indigo-50" },
        ].map((item) => (
          <div key={item.label} className="flex items-center gap-1">
            <div className={`w-3 h-3 rounded ${item.cls}`} />
            <span className="text-xs text-gray-500">{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
