// src/components/InsightsPanel.jsx
import React from "react";

export default function InsightsPanel({ currentDateIndex, dates, pr_data }) {
  if (!dates || !dates.length) {
    return <div className="text-sm text-gray-500">No data</div>;
  }

  const idx = currentDateIndex;
  const lookback = 3; // days
  const results = [];

  if (idx >= lookback) {
    const today = dates[idx];
    const past = dates[idx - lookback];

    const todayMap = pr_data[today] || {};
    const pastMap = pr_data[past] || {};

    Object.keys(todayMap).forEach(id => {
      const t = Number(todayMap[id]);
      const p = Number(pastMap[id]);
      if (!isNaN(t) && !isNaN(p) && p > 0) {
        const change = (t - p) / p;
        if (change <= -0.10) { // drop >=10%
          results.push({ id, dropPct: Math.round(change * 100) });
        }
      }
    });
  }

  return (
    <div>
      <h3 className="font-semibold mb-2">Insights</h3>
      <p className="text-xs text-gray-500 mb-3">Heuristic: flags assets dropped ≥10% vs 3 days ago.</p>

      {results.length ? (
        <ul className="space-y-2">
          {results.slice(0, 6).map(r => (
            <li key={r.id} className="p-2 bg-red-50 border border-red-100 rounded">
              <div className="text-sm font-medium">ID {r.id}</div>
              <div className="text-xs text-red-600">Dropped {Math.abs(r.dropPct)}%</div>
            </li>
          ))}
        </ul>
      ) : (
        <div className="text-sm text-gray-500">No anomalies detected</div>
      )}

      <div className="mt-3">
        <button className="px-3 py-1 bg-indigo-600 text-white text-sm rounded">Analyze (run)</button>
      </div>
    </div>
  );
}
