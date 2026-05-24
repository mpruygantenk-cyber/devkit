"use client";

import { useState } from "react";

export default function TimestampTool() {
  const [tsInput, setTsInput] = useState("");
  const [dateInput, setDateInput] = useState("");
  const [tsResult, setTsResult] = useState("");
  const [dateResult, setDateResult] = useState("");

  const tsToDate = () => {
    try {
      const ts = Number(tsInput);
      const d = new Date(ts * (ts > 1e12 ? 1 : 1000));
      setTsResult(d.toISOString().replace("T", " ").slice(0, 19) + " UTC");
    } catch { setTsResult("Invalid timestamp"); }
  };

  const dateToTs = () => {
    try {
      const d = new Date(dateInput);
      setDateResult(
        `Seconds: ${Math.floor(d.getTime() / 1000)}\nMilliseconds: ${d.getTime()}`
      );
    } catch { setDateResult("Invalid date"); }
  };

  const now = () => {
    const ms = Date.now();
    setTsInput(String(Math.floor(ms / 1000)));
    tsToDate();
  };

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
      <div className="space-y-3 rounded-lg border border-slate-800 bg-slate-900 p-5">
        <h3 className="text-sm font-medium text-slate-300">Timestamp → Date</h3>
        <div className="flex gap-2">
          <input
            className="tool-input flex-1"
            placeholder="1700000000"
            value={tsInput}
            onChange={(e) => setTsInput(e.target.value)}
          />
          <button onClick={tsToDate} className="tool-btn">Convert</button>
          <button onClick={now} className="tool-btn-ghost">Now</button>
        </div>
        {tsResult && (
          <pre className="rounded-lg border border-slate-700 bg-slate-950 p-3 font-mono text-sm text-teal-300">
            {tsResult}
          </pre>
        )}
      </div>
      <div className="space-y-3 rounded-lg border border-slate-800 bg-slate-900 p-5">
        <h3 className="text-sm font-medium text-slate-300">Date → Timestamp</h3>
        <div className="flex gap-2">
          <input
            className="tool-input flex-1"
            type="datetime-local"
            value={dateInput}
            onChange={(e) => setDateInput(e.target.value)}
          />
          <button onClick={dateToTs} className="tool-btn">Convert</button>
        </div>
        {dateResult && (
          <pre className="rounded-lg border border-slate-700 bg-slate-950 p-3 font-mono text-sm text-teal-300 whitespace-pre-wrap">
            {dateResult}
          </pre>
        )}
      </div>
    </div>
  );
}
