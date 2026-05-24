"use client";

import { useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

const SAMPLE = `# Hello, devkit!

Markdown preview with **bold**, *italic*, and \`inline code\`.

## Lists

- Item one
- Item two
  - Nested item

## Code Block

\`\`\`python
def greet(name: str) -> str:
    return f"Hello, {name}!"
\`\`\`

## Table

| Tool | Status |
|------|--------|
| JSON | Done |
| Diff | Done |

## Blockquote

> The best developer tool is the one you actually use.

## Link

[Visit GitHub](https://github.com)
`;

export default function MarkdownTool() {
  const [input, setInput] = useState(SAMPLE);

  return (
    <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
      <div>
        <label className="mb-2 block text-xs font-medium text-slate-400">EDITOR</label>
        <textarea
          className="tool-input h-[600px] resize-y font-mono"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          spellCheck={false}
        />
      </div>
      <div>
        <label className="mb-2 block text-xs font-medium text-slate-400">PREVIEW</label>
        <div className="prose prose-invert prose-sm max-w-none h-[600px] overflow-y-auto rounded-lg border border-slate-700 bg-slate-900 p-6">
          <ReactMarkdown remarkPlugins={[remarkGfm]}>
            {input}
          </ReactMarkdown>
        </div>
      </div>
    </div>
  );
}
