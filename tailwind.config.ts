import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        canvas: "#f5f4ef",
        ink: "#111111",
        steel: "#6b6b6b",
        line: "#d8d6cf",
        mist: "#ece9e1",
      },
      boxShadow: {
        card: "0 20px 60px rgba(17, 17, 17, 0.07)",
      },
      maxWidth: {
        proseWide: "68rem",
      },
    },
  },
  plugins: [],
};

export default config;
