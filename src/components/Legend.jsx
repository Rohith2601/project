// src/components/Legend.jsx
import React from "react";

const stops = ["#b91c1c", "#ea580c", "#f59e0b", "#a3e635", "#16a34a"];

export default function Legend({ min = 0, max = 1 }) {
  return (
    <div className="mt-3 flex items-center gap-3">
      <div className="text-sm text-gray-600">PR Colour Scale</div>
      <div className="flex items-center gap-0 w-64 h-4 rounded overflow-hidden border">
        {stops.map((c, i) => (
          <div key={i} style={{ background: c, flex: 1 }} />
        ))}
      </div>
      <div className="text-sm text-gray-600">{min.toFixed(3)} — {max.toFixed(3)}</div>
    </div>
  );
}
