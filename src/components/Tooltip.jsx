// src/components/Tooltip.jsx
import React from "react";

export default function Tooltip({ data = null }) {
  if (!data) return null;
  const { id, pr, xy } = data;
  const style = {
    left: xy ? xy.x + 12 : 0,
    top: xy ? xy.y + 12 : 0,
  };

  return (
    <div
      className="fixed z-50 pointer-events-none bg-white border rounded shadow-md p-2 text-sm"
      style={style}
    >
      <div className="font-medium text-gray-800">ID: {id}</div>
      <div className="text-xs text-gray-600">PR: {pr == null ? "No data" : Number(pr).toFixed(4)}</div>
    </div>
  );
}
