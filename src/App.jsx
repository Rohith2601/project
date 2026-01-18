// src/App.jsx
import React, { useEffect, useState } from "react";
import { loadMap, loadPR } from "./utils/dataLoader";
import MapView from "./components/MapView";
import DateSlider from "./components/DateSlider";
import Tooltip from "./components/Tooltip";
import Legend from "./components/Legend";
import InsightsPanel from "./components/InsightsPanel";

export default function App() {
  const [areas, setAreas] = useState([]);
  const [dates, setDates] = useState([]);
  const [pr_data, setPrData] = useState({});
  const [index, setIndex] = useState(0);
  const [hoverData, setHoverData] = useState(null);

  useEffect(() => {
    (async () => {
      try {
        const m = await loadMap();
        const pr = await loadPR();
        setAreas(m);
        setDates(pr.dates);
        setPrData(pr.pr_data);
        setIndex(0);
      } catch (err) {
        console.error("Loading data failed", err);
      }
    })();
  }, []);

  const currentDate = dates[index];
  const prForDate = currentDate ? pr_data[currentDate] || {} : {};

  // compute min/max for legend
  const vals = Object.values(prForDate).filter(v => v != null && !isNaN(v));
  const min = vals.length ? Math.min(...vals) : 0;
  const max = vals.length ? Math.max(...vals) : 1;

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <header className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Solar PV Performance (ICR 17)</h1>
          <p className="text-sm text-gray-600">Spatial map + PR time-series visualizer</p>
        </div>
        <div className="text-sm text-gray-500">Demo</div>
      </header>

      <div className="grid grid-cols-4 gap-4">
        <main className="col-span-3">
          <MapView areas={areas} prForDate={prForDate} onHover={(d) => setHoverData(d)} />
          <DateSlider dates={dates} index={index} setIndex={setIndex} />

          <Legend min={min} max={max} />
        </main>

        <aside className="col-span-1 space-y-4">
          <div className="bg-white p-4 rounded shadow">
            <h3 className="font-semibold mb-2">Details</h3>
            {hoverData ? (
              <>
                <div className="text-sm">ID: <span className="font-medium">{hoverData.id}</span></div>
                <div className="text-sm">PR: <span className="font-medium">{hoverData.pr == null ? "No data" : Number(hoverData.pr).toFixed(4)}</span></div>
                <div className="text-xs text-gray-400 mt-1">{currentDate}</div>
              </>
            ) : (
              <div className="text-sm text-gray-500">Hover an area to see details</div>
            )}
          </div>

          <div className="bg-white p-4 rounded shadow">
            <InsightsPanel currentDateIndex={index} dates={dates} pr_data={pr_data} />
          </div>

          <div className="bg-white p-4 rounded shadow text-sm">
            <div className="font-semibold mb-2">How to use</div>
            <ol className="text-xs list-decimal list-inside text-gray-600 space-y-1">
              <li>Use the slider to change date</li>
              <li>Hover tiles to show PR</li>
              <li>Insights flag recent large drops</li>
            </ol>
          </div>
        </aside>
      </div>

      <Tooltip data={hoverData} />
    </div>
  );
}
