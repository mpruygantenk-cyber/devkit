"use client";

import { useState, useMemo } from "react";

function decodeJWT(token: string) {
  const parts = token.split(".");
  if (parts.length !== 3) return { error: "Invalid JWT: expected 3 parts" };

  const decoder = (b64: string) => {
    try {
      const json = atob(b64.replace(/-/g, "+").replace(/_/g, "/"));
      return JSON.parse(json);
    } catch {
      return null;
    }
  };

  const header = decoder(parts[0]);
  const payload = decoder(parts[1]);

  if (!header || !payload) return { error: "Failed to decode base64" };

  const now = Math.floor(Date.now() / 1000);
  const info: string[] = [];
  if (payload.exp) {
    info.push(payload.exp < now ? "EXPIRED" : `expires ${new Date(payload.exp * 1000).toLocaleString()}`);
  }
  if (payload.iat) {
    info.push(`issued ${new Date(payload.iat * 1000).toLocaleString()}`);
  }
  if (payload.iss) info.push(`issuer: ${payload.iss}`);
  if (payload.sub) info.push(`subject: ${payload.sub}`);

  return { header, payload, info };
}

export default function JwtTool() {
  const [token, setToken] = useState("");

  const result = useMemo(() => (token ? decodeJWT(token) : null), [token]);

  return (
    <div className="space-y-4">
      <textarea
        className="tool-input h-24 resize-y"
        placeholder="eyJhbGciOiJIUzI1NiIs..."
        value={token}
        onChange={(e) => setToken(e.target.value)}
        spellCheck={false}
      />
      {result && "error" in result && (
        <pre className="rounded-lg border border-red-700 bg-red-950/30 p-4 font-mono text-sm text-red-400">
          {result.error}
        </pre>
      )}
      {result && !("error" in result) && (
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          <div>
            <h3 className="mb-2 text-xs font-medium text-teal-400">HEADER</h3>
            <pre className="overflow-auto rounded-lg border border-slate-700 bg-slate-900 p-4 font-mono text-sm text-slate-200">
              {JSON.stringify(result.header, null, 2)}
            </pre>
          </div>
          <div>
            <h3 className="mb-2 text-xs font-medium text-teal-400">PAYLOAD</h3>
            <pre className="overflow-auto rounded-lg border border-slate-700 bg-slate-900 p-4 font-mono text-sm text-slate-200">
              {JSON.stringify(result.payload, null, 2)}
            </pre>
          </div>
          {result.info.length > 0 && (
            <div className="lg:col-span-2">
              <h3 className="mb-2 text-xs font-medium text-teal-400">INFO</h3>
              <div className="flex flex-wrap gap-2">
                {result.info.map((i) => (
                  <span key={i} className="rounded-full border border-slate-700 px-3 py-1 text-xs text-slate-300">
                    {i}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
