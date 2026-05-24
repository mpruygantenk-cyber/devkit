"use client";

import { useState, useCallback } from "react";

export default function JsonTool() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [error, setError] = useState("");
  const [indent, setIndent] = useState(2);

  const format = useCallback(() => {
    try {
      const obj = JSON.parse(input);
      setOutput(JSON.stringify(obj, null, indent));
      setError("");
    } catch (e: any) {
      setError(e.message);
      setOutput("");
    }
  }, [input, indent]);

  const minify = useCallback(() => {
    try {
      const obj = JSON.parse(input);
      setOutput(JSON.stringify(obj));
      setError("");
    } catch (e: any) {
      setError(e.message);
      setOutput("");
    }
  }, [input]);

  const validate = useCallback(() => {
    try {
      JSON.parse(input);
      setError("Valid JSON");
    } catch (e: any) {
      setError(e.message);
    }
  }, [input]);

  const clear = () => {
    setInput("");
    setOutput("");
    setError("");
  };

  return (
    <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
      <div>
        <div className="mb-2 flex items-center justify-between">
          <label className="text-xs font-medium text-slate-400">INPUT</label>
          <button onClick={clear} className="tool-btn-ghost">Clear</button>
        </div>
        <textarea
          className="tool-input h-96 resize-y"
          placeholder='{"key": "value"}'
          value={input}
          onChange={(e) => setInput(e.target.value)}
          spellCheck={false}
        />
      </div>
      <div>
        <div className="mb-2 flex items-center justify-between gap-2">
          <label className="text-xs font-medium text-slate-400">OUTPUT</label>
          <div className="flex items-center gap-1">
            <label className="text-[10px] text-slate-500">Indent:</label>
            <select
              value={indent}
              onChange={(e) => setIndent(Number(e.target.value))}
              className="rounded border border-slate-700 bg-slate-900 px-1 py-0.5 text-xs text-slate-300"
            >
              <option value={2}>2</option>
              <option value={4}>4</option>
            </select>
            <button onClick={format} className="tool-btn">Format</button>
            <button onClick={minify} className="tool-btn-ghost">Minify</button>
            <button onClick={validate} className="tool-btn-ghost">Validate</button>
          </div>
        </div>
        {error ? (
          <pre
            className={`h-96 overflow-auto rounded-lg border p-4 font-mono text-sm whitespace-pre-wrap ${
              error === "Valid JSON"
                ? "border-green-700 bg-green-950/30 text-green-400"
                : "border-red-700 bg-red-950/30 text-red-400"
            }`}
          >
            {error}
          </pre>
        ) : (
          <pre className="h-96 overflow-auto rounded-lg border border-slate-700 bg-slate-900 p-4 font-mono text-sm text-slate-200 whitespace-pre-wrap">
            {output || "Output will appear here..."}
          </pre>
        )}
      </div>
    </div>
  );
}
