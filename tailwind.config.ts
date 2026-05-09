import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: "#1a2744",
          50: "#e8ecf4",
          100: "#c5cedf",
          200: "#9eadc8",
          300: "#778cb1",
          400: "#5a749f",
          500: "#3d5c8d",
          600: "#2e4a78",
          700: "#1a2744",
          800: "#131e35",
          900: "#0c1422",
        },
        gold: {
          DEFAULT: "#c9a84c",
          50: "#fdf8ec",
          100: "#f9edcc",
          200: "#f3d98a",
          300: "#ecc14a",
          400: "#c9a84c",
          500: "#a8893a",
          600: "#8a6f2c",
          700: "#6b561f",
          800: "#4d3d14",
          900: "#2e250a",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      animation: {
        "fade-up": "fadeUp 0.6s ease-out forwards",
        "count-up": "countUp 2s ease-out forwards",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
