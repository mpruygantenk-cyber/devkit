"use client";

import { useState, useMemo } from "react";

export default function RegexTool() {
  const [pattern, setPattern] = useState("");
  const [flags, setFlags] = useState("gi");
  const [test, setTest] = useState("");

  const result = useMemo((): {
    valid: true; matches: { index: number; match: string; groups: string[] }[]; count: number;
  } | { valid: false; error: string } | null => {
    if (!pattern) return null;
    try {
      const re = new RegExp(pattern, flags);
      const matches: { index: number; match: string; groups: string[] }[] = [];
      let m: RegExpExecArray | null;

      if (flags.includes("g")) {
        while ((m = re.exec(test)) !== null) {
          matches.push({
            index: m.index,
            match: m[0],
            groups: m.slice(1),
          });
          if (m[0] === "") re.lastIndex++;
        }
      } else {
        m = re.exec(test);
        if (m) {
          matches.push({ index: m.index, match: m[0], groups: m.slice(1) });
        }
      }

      return { valid: true, matches, count: matches.length };
    } catch (e: any) {
      return { valid: false, error: e.message };
    }
  }, [pattern, flags, test]);

  return (
    <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
      <div className="space-y-3">
        <div className="flex gap-2">
          <span className="self-center font-mono text-slate-400">/</span>
          <input
            className="tool-input flex-1"
            placeholder="pattern"
            value={pattern}
            onChange={(e) => setPattern(e.target.value)}
          />
          <span className="self-center font-mono text-slate-400">/</span>
          <input
            className="w-16 tool-input"
            placeholder="gi"
            value={flags}
            onChange={(e) => setFlags(e.target.value)}
          />
        </div>
        <textarea
          className="tool-input h-48 resize-y"
          placeholder="Test string..."
          value={test}
          onChange={(e) => setTest(e.target.value)}
          spellCheck={false}
        />
      </div>
      <div>
        {!result && (
          <p className="text-sm text-slate-500">Enter a pattern and test string.</p>
        )}
        {result && !result.valid && (
          <pre className="rounded-lg border border-red-700 bg-red-950/30 p-4 font-mono text-sm text-red-400">
            {result.error}
          </pre>
        )}
        {result && result.valid && (() => {
          const r = result;
          return (
            <div className="space-y-2">
              <p className="text-sm text-slate-400">
                {r.count} match{r.count !== 1 ? "es" : ""}
              </p>
              <pre className="overflow-auto rounded-lg border border-slate-700 bg-slate-900 p-4 font-mono text-sm text-slate-200 whitespace-pre-wrap">
                {r.matches.length === 0
                  ? "No matches."
                  : r.matches.map((m, i) =>
                      `[${i}] index=${m.index}  match="${m.match}"` +
                      (m.groups.length ? `  groups=[${m.groups.join(",")}]` : "")
                    ).join("\n")}
              </pre>
            </div>
          );
        })()}
      </div>
    </div>
  );
}
