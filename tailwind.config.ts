import type { Config } from "tailwindcss";
export default {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        primary: { DEFAULT: "#1a6fb5", light: "#3d8fd6", dark: "#0d4f87" },
        accent: { DEFAULT: "#f59e0b", light: "#fbbf24" },
        surface: { DEFAULT: "#f0f7ff", card: "#ffffff", dark: "#e8f2fb" },
      },
      fontFamily: {
        arabic: ["Noto Kufi Arabic", "sans-serif"],
        heading: ["Tajawal", "sans-serif"],
      },
    },
  },
  plugins: [],
} satisfies Config;
