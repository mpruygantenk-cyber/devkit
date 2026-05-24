import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        surface: {
          DEFAULT: "#0f172a",
          raised: "#1e293b",
          overlay: "#334155",
        },
        accent: {
          DEFAULT: "#2dd4bf",
          dim: "#0d9488",
        },
      },
    },
  },
  plugins: [],
};
export default config;
