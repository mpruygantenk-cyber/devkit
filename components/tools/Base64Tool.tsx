"use client";

import { useState, useCallback } from "react";

export default function Base64Tool() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [mode, setMode] = useState<"encode" | "decode">("encode");

  const convert = useCallback(() => {
    try {
      if (mode === "encode") {
        setOutput(btoa(unescape(encodeURIComponent(input))));
      } else {
        setOutput(decodeURIComponent(escape(atob(input))));
      }
    } catch {
      setOutput("Error: invalid input");
    }
  }, [input, mode]);

  const copy = () => navigator.clipboard.writeText(output);

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <button
          onClick={() => { setMode("encode"); setOutput(""); }}
          className={mode === "encode" ? "tool-btn" : "tool-btn-ghost"}
        >
          Encode
        </button>
        <button
          onClick={() => { setMode("decode"); setOutput(""); }}
          className={mode === "decode" ? "tool-btn" : "tool-btn-ghost"}
        >
          Decode
        </button>
      </div>
      <textarea
        className="tool-input h-40 resize-y"
        placeholder={mode === "encode" ? "Text to encode..." : "Base64 string to decode..."}
        value={input}
        onChange={(e) => setInput(e.target.value)}
        spellCheck={false}
      />
      <button onClick={convert} className="tool-btn">Convert</button>
      {output && (
        <div className="relative">
          <pre className="overflow-auto rounded-lg border border-slate-700 bg-slate-900 p-4 font-mono text-sm text-teal-300 whitespace-pre-wrap">
            {output}
          </pre>
          <button
            onClick={copy}
            className="absolute right-2 top-2 tool-btn-ghost"
          >
            Copy
          </button>
        </div>
      )}
    </div>
  );
}
