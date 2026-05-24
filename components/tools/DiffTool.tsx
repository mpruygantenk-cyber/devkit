"use client";

import { useState, useMemo } from "react";

interface DiffLine {
  type: "same" | "added" | "removed";
  text: string;
  numA?: number;
  numB?: number;
}

function computeDiff(a: string, b: string): DiffLine[] {
  const linesA = a.split("\n");
  const linesB = b.split("\n");
  const m = linesA.length;
  const n = linesB.length;

  // LCS table
  const dp: number[][] = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      if (linesA[i - 1] === linesB[j - 1]) {
        dp[i][j] = dp[i - 1][j - 1] + 1;
      } else {
        dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]);
      }
    }
  }

  // Backtrack
  const result: DiffLine[] = [];
  let i = m, j = n;
  while (i > 0 || j > 0) {
    if (i > 0 && j > 0 && linesA[i - 1] === linesB[j - 1]) {
      result.unshift({ type: "same", text: linesA[i - 1], numA: i, numB: j });
      i--; j--;
    } else if (j > 0 && (i === 0 || dp[i][j - 1] >= dp[i - 1][j])) {
      result.unshift({ type: "added", text: linesB[j - 1], numB: j });
      j--;
    } else {
      result.unshift({ type: "removed", text: linesA[i - 1], numA: i });
      i--;
    }
  }

  return result;
}

export default function DiffTool() {
  const [left, setLeft] = useState("");
  const [right, setRight] = useState("");

  const diff = useMemo(() => computeDiff(left, right), [left, right]);

  return (
    <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
      <div>
        <label className="mb-1 block text-xs font-medium text-slate-400">ORIGINAL</label>
        <textarea
          className="tool-input h-96 resize-y"
          placeholder="Original text..."
          value={left}
          onChange={(e) => setLeft(e.target.value)}
          spellCheck={false}
        />
      </div>
      <div>
        <label className="mb-1 block text-xs font-medium text-slate-400">CHANGED</label>
        <textarea
          className="tool-input h-96 resize-y"
          placeholder="Changed text..."
          value={right}
          onChange={(e) => setRight(e.target.value)}
          spellCheck={false}
        />
      </div>
      {(left || right) && (
        <div className="xl:col-span-2">
          <label className="mb-2 block text-xs font-medium text-slate-400">
            DIFF ({diff.filter((d) => d.type !== "same").length} changes)
          </label>
          <pre className="overflow-auto rounded-lg border border-slate-700 bg-slate-900 p-4 font-mono text-xs leading-relaxed">
            {diff.map((line, i) => {
              const num = (line.numA || line.numB || "").toString().padStart(4, " ");
              const sign = line.type === "added" ? "+" : line.type === "removed" ? "-" : " ";
              const bg = line.type === "added"
                ? "bg-green-950/40"
                : line.type === "removed"
                  ? "bg-red-950/40"
                  : "";
              const fg = line.type === "added"
                ? "text-green-400"
                : line.type === "removed"
                  ? "text-red-400"
                  : "text-slate-500";
              return (
                <div key={i} className={`flex gap-3 ${bg}`}>
                  <span className={`w-12 shrink-0 text-right ${fg}`}>{sign} {num}</span>
                  <span className={fg}>{line.text || " "}</span>
                </div>
              );
            })}
          </pre>
        </div>
      )}
    </div>
  );
}
