"use client";

import { notFound } from "next/navigation";
import { tools } from "@/lib/tools";

import JsonTool from "@/components/tools/JsonTool";
import Base64Tool from "@/components/tools/Base64Tool";
import TimestampTool from "@/components/tools/TimestampTool";
import UuidTool from "@/components/tools/UuidTool";
import RegexTool from "@/components/tools/RegexTool";
import JwtTool from "@/components/tools/JwtTool";
import ColorTool from "@/components/tools/ColorTool";
import DiffTool from "@/components/tools/DiffTool";
import MarkdownTool from "@/components/tools/MarkdownTool";

const toolMap: Record<string, React.ComponentType> = {
  json: JsonTool,
  base64: Base64Tool,
  timestamp: TimestampTool,
  uuid: UuidTool,
  regex: RegexTool,
  jwt: JwtTool,
  color: ColorTool,
  diff: DiffTool,
  markdown: MarkdownTool,
};

export default function ToolPage({ params }: { params: { tool: string } }) {
  const tool = tools.find((t) => t.id === params.tool);
  if (!tool) notFound();

  const Component = toolMap[params.tool];
  if (!Component) notFound();

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-100">
          {tool.icon} {tool.name}
        </h1>
        <p className="mt-1 text-sm text-slate-400">{tool.description}</p>
      </div>
      <Component />
    </div>
  );
}
