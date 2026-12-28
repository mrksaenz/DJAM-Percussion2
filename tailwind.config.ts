import type { Config } from "tailwindcss";

// Score paper + field + workshop (pw-design-research.md, Dec 28, 2026).
const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: "#F3EDE1",
        paper2: "#E9DFCC",
        ink: "#171410",
        field: "#1E3A2E",
        rosewood: "#7A3B26",
        brass: "#B98A2F",
        tape: "#FFFDF6",
        canvas: "#F3EDE1",
        steel: "#5C554A",
        line: "#D8CDB4",
        mist: "#E9DFCC",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        display: ["var(--font-sans)", "system-ui", "sans-serif"],
        serif: ["var(--font-serif)", "Georgia", "serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      boxShadow: {
        card: "0 20px 60px rgba(23, 20, 16, 0.07)",
        hard: "6px 6px 0 #171410",
      },
      maxWidth: { proseWide: "68rem" },
    },
  },
  plugins: [],
};
export default config;
