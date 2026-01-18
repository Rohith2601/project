// src/components/DateSlider.jsx
import React from "react";

export default function DateSlider({ dates = [], index = 0, setIndex = () => {} }) {
  if (!dates.length) return null;
  return (
    <div className="mt-4 flex items-center gap-4">
      <input
        type="range"
        min={0}
        max={Math.max(0, dates.length - 1)}
        value={index}
        onChange={(e) => setIndex(Number(e.target.value))}
        className="w-full"
      />
      <select value={dates[index]} onChange={(e) => setIndex(dates.indexOf(e.target.value))} className="border rounded px-2 py-1">
        {dates.map(d => <option key={d} value={d}>{d}</option>)}
      </select>
    </div>
  );
}
