"use client";

import { useState, useMemo } from "react";

interface Color {
  hex: string;
  rgb: [number, number, number];
  hsl: [number, number, number];
}

function hexToRgb(hex: string): [number, number, number] | null {
  const m = hex.match(/^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i);
  if (!m) return null;
  return [parseInt(m[1], 16), parseInt(m[2], 16), parseInt(m[3], 16)];
}

function rgbToHsl(r: number, g: number, b: number): [number, number, number] {
  r /= 255; g /= 255; b /= 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  let h = 0, s = 0;
  const l = (max + min) / 2;
  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    if (max === r) h = ((g - b) / d + (g < b ? 6 : 0)) / 6;
    else if (max === g) h = ((b - r) / d + 2) / 6;
    else h = ((r - g) / d + 4) / 6;
  }
  return [Math.round(h * 360), Math.round(s * 100), Math.round(l * 100)];
}

export default function ColorTool() {
  const [hexInput, setHexInput] = useState("#2dd4bf");

  const color = useMemo((): Color | null => {
    const hex = hexInput.startsWith("#") ? hexInput : `#${hexInput}`;
    const rgb = hexToRgb(hex);
    if (!rgb) return null;
    const hsl = rgbToHsl(...rgb);
    return { hex: hex.toLowerCase(), rgb, hsl };
  }, [hexInput]);

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <input
          className="tool-input flex-1 font-mono"
          placeholder="#2dd4bf"
          value={hexInput}
          onChange={(e) => setHexInput(e.target.value)}
        />
        {color && (
          <div
            className="h-10 w-10 rounded-lg border border-slate-600"
            style={{ backgroundColor: color.hex }}
          />
        )}
      </div>
      {color ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-lg border border-slate-800 bg-slate-900 p-4">
            <p className="mb-1 text-xs text-slate-500">HEX</p>
            <p className="font-mono text-lg text-slate-100">{color.hex}</p>
          </div>
          <div className="rounded-lg border border-slate-800 bg-slate-900 p-4">
            <p className="mb-1 text-xs text-slate-500">RGB</p>
            <p className="font-mono text-lg text-slate-100">
              rgb({color.rgb.join(", ")})
            </p>
          </div>
          <div className="rounded-lg border border-slate-800 bg-slate-900 p-4">
            <p className="mb-1 text-xs text-slate-500">HSL</p>
            <p className="font-mono text-lg text-slate-100">
              hsl({color.hsl[0]}, {color.hsl[1]}%, {color.hsl[2]}%)
            </p>
          </div>
        </div>
      ) : (
        <p className="text-sm text-red-400">Invalid hex color</p>
      )}
    </div>
  );
}
