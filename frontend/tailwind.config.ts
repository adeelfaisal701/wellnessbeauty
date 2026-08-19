import type { Config } from "tailwindcss";
const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        rose: {
          50:  "#fff1f3",
          100: "#ffe4e9",
          200: "#fecdd6",
          300: "#fda4b5",
          400: "#fb7091",
          500: "#f43f6a",
          600: "#e11d4a",
          700: "#be123c",
          800: "#9f1239",
          900: "#881337",
          950: "#4c0519",
        },
        blush: {
          50:  "#fdf2f8",
          100: "#fce7f3",
          200: "#fbcfe8",
          300: "#f9a8d4",
          400: "#f472b6",
          500: "#ec4899",
          600: "#db2777",
        },
        gold: {
          50:  "#fffbeb",
          100: "#fef3c7",
          200: "#fde68a",
          300: "#fcd34d",
          400: "#fbbf24",
          500: "#f59e0b",
          600: "#d97706",
        },
        cream: {
          50:  "#fefdf9",
          100: "#fdf8ee",
          200: "#fbf0d5",
          300: "#f7e4b0",
        }
      },
      fontFamily: {
        sans:  ["var(--font-inter)", "sans-serif"],
        serif: ["var(--font-playfair)", "Georgia", "serif"],
      },
      animation: {
        "fade-up":    "fadeUp 0.6s ease forwards",
        "fade-in":    "fadeIn 0.4s ease forwards",
        "float":      "float 6s ease-in-out infinite",
        "shimmer":    "shimmer 2s linear infinite",
        "pulse-slow": "pulse 3s ease-in-out infinite",
      },
      keyframes: {
        fadeUp:  { from: { opacity: "0", transform: "translateY(24px)" }, to: { opacity: "1", transform: "translateY(0)" } },
        fadeIn:  { from: { opacity: "0" }, to: { opacity: "1" } },
        float:   { "0%,100%": { transform: "translateY(0px)" }, "50%": { transform: "translateY(-12px)" } },
        shimmer: { "0%": { backgroundPosition: "-200% 0" }, "100%": { backgroundPosition: "200% 0" } },
      },
      backgroundImage: {
        "hero-gradient":    "linear-gradient(135deg, #fff1f3 0%, #fdf2f8 40%, #fce7f3 70%, #fff8f0 100%)",
        "card-gradient":    "linear-gradient(145deg, rgba(255,255,255,0.9), rgba(253,242,248,0.6))",
        "button-gradient":  "linear-gradient(135deg, #f43f6a 0%, #ec4899 50%, #e11d4a 100%)",
        "gold-gradient":    "linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%)",
        "shimmer-gradient": "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.6) 50%, transparent 100%)",
      },
      boxShadow: {
        "beauty":     "0 8px 32px rgba(244,63,106,0.15), 0 2px 8px rgba(244,63,106,0.08)",
        "beauty-lg":  "0 20px 60px rgba(244,63,106,0.2), 0 8px 24px rgba(244,63,106,0.12)",
        "card":       "0 4px 24px rgba(0,0,0,0.06), 0 1px 4px rgba(0,0,0,0.04)",
        "card-hover": "0 12px 40px rgba(0,0,0,0.1), 0 4px 12px rgba(0,0,0,0.06)",
        "glow":       "0 0 40px rgba(244,63,106,0.3)",
        "inner-glow": "inset 0 1px 0 rgba(255,255,255,0.8)",
      },
    },
  },
  plugins: [],
};
export default config;
