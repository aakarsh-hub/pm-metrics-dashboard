import React from "react";
import { funnelData } from "../data/mockData";

export const FunnelChart: React.FC = () => {
  const max = funnelData[0].count;

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
      <h3 className="text-base font-semibold text-gray-900 mb-1">Acquisition Funnel</h3>
      <p className="text-xs text-gray-400 mb-5">Monthly conversion pipeline</p>

      <div className="space-y-2">
        {funnelData.map((stage, i) => {
          const width = (stage.count / max) * 100;
          const dropOff = i > 0 ? (100 - stage.convRate).toFixed(1) : null;
          const colors = [
            "bg-indigo-600", "bg-indigo-500", "bg-indigo-400",
            "bg-indigo-300", "bg-indigo-200", "bg-indigo-100",
          ];

          return (
            <div key={stage.stage}>
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs font-medium text-gray-700">{stage.stage}</span>
                <div className="flex items-center gap-3">
                  {dropOff && (
                    <span className="text-xs text-red-400">↓ {dropOff}% drop</span>
                  )}
                  <span className="text-xs font-semibold text-gray-900">
                    {stage.count.toLocaleString()}
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="flex-1 bg-gray-100 rounded-full h-7 overflow-hidden">
                  <div
                    className={`${colors[i]} h-full rounded-full flex items-center justify-end pr-3 transition-all duration-700`}
                    style={{ width: `${width}%` }}
                  >
                    <span className="text-xs font-semibold text-white opacity-90">
                      {stage.convRate.toFixed(1)}%
                    </span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-5 pt-4 border-t border-gray-100 grid grid-cols-3 gap-4 text-center">
        <div>
          <p className="text-xs text-gray-400">Overall Conv.</p>
          <p className="text-sm font-bold text-indigo-600">
            {((funnelData[funnelData.length - 1].count / funnelData[0].count) * 100).toFixed(2)}%
          </p>
        </div>
        <div>
          <p className="text-xs text-gray-400">Biggest Drop</p>
          <p className="text-sm font-bold text-red-500">Visitors→Signup</p>
        </div>
        <div>
          <p className="text-xs text-gray-400">Best Conv.</p>
          <p className="text-sm font-bold text-emerald-600">Onboard→Lesson</p>
        </div>
      </div>
    </div>
  );
};
