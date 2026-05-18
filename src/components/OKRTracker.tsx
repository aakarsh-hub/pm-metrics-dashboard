import React, { useState } from "react";
import { okrData } from "../data/mockData";

const statusConfig = {
  on_track: { label: "On Track", cls: "bg-emerald-50 text-emerald-600 border-emerald-200" },
  at_risk: { label: "At Risk", cls: "bg-amber-50 text-amber-600 border-amber-200" },
  behind: { label: "Behind", cls: "bg-red-50 text-red-500 border-red-200" },
};

const ProgressBar: React.FC<{ value: number; color?: string }> = ({ value, color = "bg-indigo-500" }) => (
  <div className="flex items-center gap-2">
    <div className="flex-1 bg-gray-100 rounded-full h-1.5">
      <div
        className={`${color} h-1.5 rounded-full transition-all duration-500`}
        style={{ width: `${Math.min(value, 100)}%` }}
      />
    </div>
    <span className="text-xs font-medium text-gray-600 w-8 text-right">{value}%</span>
  </div>
);

export const OKRTracker: React.FC = () => {
  const [expanded, setExpanded] = useState<number | null>(0);

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
      <div className="flex items-center justify-between mb-5">
        <div>
          <h3 className="text-base font-semibold text-gray-900">OKR Tracker</h3>
          <p className="text-xs text-gray-400 mt-0.5">Q1 2025 Objectives & Key Results</p>
        </div>
        <div className="flex gap-2">
          {Object.entries(statusConfig).map(([key, { label, cls }]) => (
            <span key={key} className={`text-xs px-2 py-0.5 rounded-full border font-medium ${cls}`}>{label}</span>
          ))}
        </div>
      </div>

      <div className="space-y-3">
        {okrData.map((obj, idx) => {
          const { label, cls } = statusConfig[obj.status];
          const isOpen = expanded === idx;

          return (
            <div key={idx} className="border border-gray-100 rounded-xl overflow-hidden">
              <button
                onClick={() => setExpanded(isOpen ? null : idx)}
                className="w-full flex items-center justify-between p-4 hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="text-left min-w-0">
                    <p className="text-sm font-semibold text-gray-900 truncate">{obj.objective}</p>
                    <p className="text-xs text-gray-400">{obj.owner} · {obj.quarter}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 flex-shrink-0 ml-3">
                  <span className={`text-xs px-2 py-0.5 rounded-full border font-medium ${cls}`}>{label}</span>
                  <div className="w-24">
                    <ProgressBar value={obj.progress} />
                  </div>
                  <span className="text-gray-400 text-sm">{isOpen ? "↑" : "↓"}</span>
                </div>
              </button>

              {isOpen && (
                <div className="border-t border-gray-100 px-4 py-3 bg-gray-50 space-y-3">
                  {obj.keyResults.map((kr, kIdx) => (
                    <div key={kIdx} className="bg-white rounded-lg p-3 border border-gray-100">
                      <div className="flex items-start justify-between mb-2">
                        <p className="text-xs font-medium text-gray-700">{kr.kr}</p>
                        <span className="text-xs text-gray-400 ml-2 flex-shrink-0">
                          {kr.current}{kr.unit} / {kr.target}{kr.unit}
                        </span>
                      </div>
                      <ProgressBar
                        value={kr.progress}
                        color={kr.progress >= 80 ? "bg-emerald-500" : kr.progress >= 50 ? "bg-amber-400" : "bg-red-400"}
                      />
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
