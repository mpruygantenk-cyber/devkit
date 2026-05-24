"use client";

import { useState, useCallback } from "react";

function generateUUIDv4(): string {
  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    const v = c === "x" ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}

function generateUUIDv7(): string {
  const ts = Date.now();
  const hex = ts.toString(16).padStart(12, "0");
  const rand = Array.from({ length: 20 }, () =>
    Math.floor(Math.random() * 16).toString(16)
  ).join("");
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-7${rand.slice(0, 3)}-${(8 + Math.floor(Math.random() * 4)).toString(16)}${rand.slice(4, 7)}-${rand.slice(7, 19)}`;
}

export default function UuidTool() {
  const [uuids, setUuids] = useState<string[]>([]);
  const [count, setCount] = useState(1);

  const generate = useCallback(() => {
    const list: string[] = [];
    for (let i = 0; i < count; i++) {
      list.push(generateUUIDv4());
    }
    setUuids(list);
  }, [count]);

  const copyAll = () => navigator.clipboard.writeText(uuids.join("\n"));

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <label className="text-xs text-slate-400">Count:</label>
        <input
          type="number"
          min={1}
          max={50}
          value={count}
          onChange={(e) => setCount(Number(e.target.value))}
          className="w-20 rounded border border-slate-700 bg-slate-900 px-2 py-1 text-sm text-slate-200"
        />
        <button onClick={generate} className="tool-btn">Generate UUID v4</button>
      </div>
      {uuids.length > 0 && (
        <div className="relative">
          <pre className="overflow-auto rounded-lg border border-slate-700 bg-slate-900 p-4 font-mono text-sm text-teal-300">
            {uuids.join("\n")}
          </pre>
          <button onClick={copyAll} className="absolute right-2 top-2 tool-btn-ghost">Copy All</button>
        </div>
      )}
    </div>
  );
}
