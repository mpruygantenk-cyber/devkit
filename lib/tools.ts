export interface Tool {
  id: string;
  name: string;
  icon: string;
  description: string;
}

export const tools: Tool[] = [
  { id: "json", name: "JSON", icon: "{ }", description: "Format, validate, minify" },
  { id: "base64", name: "Base64", icon: "64", description: "Encode & decode" },
  { id: "timestamp", name: "Timestamp", icon: "@", description: "Unix time converter" },
  { id: "uuid", name: "UUID", icon: "#", description: "Generator & validator" },
  { id: "regex", name: "Regex", icon: ".*", description: "Test patterns live" },
  { id: "jwt", name: "JWT", icon: "{}", description: "Decode & inspect" },
  { id: "color", name: "Color", icon: "[]", description: "Convert hex/rgb/hsl" },
  { id: "diff", name: "Diff", icon: "<>", description: "Text difference" },
  { id: "markdown", name: "Markdown", icon: "MD", description: "Live preview editor" },
];
