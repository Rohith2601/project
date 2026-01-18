// src/utils/colorScale.js
// simple linear mapping to a 5-color scale
const COLOR_STOPS = [
  "#b91c1c", // deep red
  "#ea580c", // orange
  "#f59e0b", // gold
  "#a3e635", // lime
  "#16a34a"  // green
];

export function getColorForValue(v, min = 0, max = 1) {
  if (v === null || v === undefined || Number.isNaN(v)) return "#e5e7eb"; // gray for missing
  // clamp
  const val = Math.max(min, Math.min(max, v));
  const t = (val - min) / (max - min || 1);
  const idx = Math.floor(t * (COLOR_STOPS.length - 1));
  return COLOR_STOPS[idx];
}
