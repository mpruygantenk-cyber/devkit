"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { tools } from "@/lib/tools";

export default function Sidebar() {
  const pathname = usePathname();
  const current = pathname.split("/").pop() || "json";

  return (
    <aside className="flex w-56 shrink-0 flex-col border-r border-slate-800 bg-slate-900">
      <Link href="/json" className="border-b border-slate-800 px-5 py-4">
        <span className="text-lg font-bold tracking-tight text-teal-400">
          devkit
        </span>
        <span className="ml-2 text-xs text-slate-500">v0.1</span>
      </Link>

      <nav className="flex-1 space-y-0.5 overflow-y-auto px-3 py-3">
        {tools.map((tool) => (
          <Link
            key={tool.id}
            href={`/${tool.id}`}
            className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors ${
              current === tool.id
                ? "bg-slate-800 text-teal-400"
                : "text-slate-400 hover:bg-slate-800/50 hover:text-slate-200"
            }`}
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-md bg-slate-800 font-mono text-xs font-bold text-slate-300">
              {tool.icon}
            </span>
            <div className="flex flex-col leading-tight">
              <span className="font-medium">{tool.name}</span>
              <span className="text-[10px] text-slate-500">{tool.description}</span>
            </div>
          </Link>
        ))}
      </nav>

      <div className="border-t border-slate-800 px-4 py-3">
        <a
          href="https://github.com/mpruygantenk-cyber/devkit"
          className="text-xs text-slate-600 hover:text-slate-400"
          target="_blank"
          rel="noopener"
        >
          GitHub →
        </a>
      </div>
    </aside>
  );
}
