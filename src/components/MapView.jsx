// src/components/MapView.jsx
import React, { useMemo } from "react";
import { getColorForValue } from "../utils/colorScale";

export default function MapView({ areas = [], prForDate = {}, onHover = () => {} }) {
  // compute bounds for viewBox
  const { viewBox, polys } = useMemo(() => {
    if (!areas.length) return { viewBox: "0 0 100 100", polys: [] };

    let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
    areas.forEach(area => {
      area.points.forEach(p => {
        if (p.x < minX) minX = p.x;
        if (p.x > maxX) maxX = p.x;
        if (p.y < minY) minY = p.y;
        if (p.y > maxY) maxY = p.y;
      });
    });
    const padX = (maxX - minX) * 0.04 || 10;
    const padY = (maxY - minY) * 0.04 || 10;

    const viewBox = `${minX - padX} ${minY - padY} ${maxX - minX + padX * 2} ${maxY - minY + padY * 2}`;

    const polys = areas.map(area => {
      const pts = area.points.map(p => `${p.x},${p.y}`).join(" ");
      // centroid approx
      const cx = area.points.reduce((s, p) => s + p.x, 0) / area.points.length;
      const cy = area.points.reduce((s, p) => s + p.y, 0) / area.points.length;
      return { id: area.id, pointsStr: pts, cx, cy };
    });

    return { viewBox, polys };
  }, [areas]);

  // compute per-date min/max for color scaling
  const vals = Object.values(prForDate || {}).filter(v => v !== null && v !== undefined && !isNaN(v));
  const minVal = vals.length ? Math.min(...vals) : 0;
  const maxVal = vals.length ? Math.max(...vals) : 1;

  return (
    <div className="w-full bg-white rounded shadow">
      <svg viewBox={viewBox} width="100%" height="640" preserveAspectRatio="xMidYMid meet">
        <defs>
          <filter id="softShadow" x="-50%" y="-50%" width="200%" height="200%">
            <feDropShadow dx="0" dy="3" stdDeviation="6" floodColor="#000" floodOpacity="0.08" />
          </filter>
        </defs>

        {polys.map(p => {
          const pr = prForDate?.[p.id];
          const fill = getColorForValue(pr, minVal, maxVal);
          return (
            <g key={p.id}>
              <polygon
                points={p.pointsStr}
                fill={fill}
                stroke="#374151"
                strokeOpacity={0.12}
                strokeWidth={0.8}
                onMouseEnter={(e) => onHover({ id: p.id, pr, xy: { x: e.clientX, y: e.clientY } })}
                onMouseMove={(e) => onHover({ id: p.id, pr, xy: { x: e.clientX, y: e.clientY } })}
                onMouseLeave={() => onHover(null)}
                style={{ cursor: "pointer", filter: "url(#softShadow)" }}
              />
            </g>
          );
        })}

      </svg>
    </div>
  );
}
