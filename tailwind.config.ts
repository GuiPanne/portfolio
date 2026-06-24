import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bg:         "var(--bg)",
        "bg-alt":   "var(--bg-alt)",
        text:       "var(--text)",
        muted:      "var(--muted)",
        primary:    "var(--primary)",
        secondary:  "var(--secondary)",
        accent:     "var(--accent)",
        soft:       "var(--soft)",
      },
      fontFamily: {
        body:    ["var(--font-body)"],
        heading: ["var(--font-heading)"],
      },
    },
  },
  plugins: [],
};
export default config;
