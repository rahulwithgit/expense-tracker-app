import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: [
          "ui-sans-serif",
          "system-ui",
          "Segoe UI",
          "Roboto",
          "Helvetica Neue",
          "Arial",
          "sans-serif",
        ],
      },
      animation: {
        blob: "blob 8s ease-in-out infinite",
        "blob-slow": "blob 12s ease-in-out infinite reverse",
        "fade-in-up": "fadeInUp 0.55s ease-out forwards",
        "fade-in": "fadeIn 0.4s ease-out forwards",
      },
      keyframes: {
        blob: {
          "0%, 100%": { transform: "translate(0, 0) scale(1)" },
          "33%": { transform: "translate(24px, -40px) scale(1.05)" },
          "66%": { transform: "translate(-16px, 16px) scale(0.95)" },
        },
        fadeInUp: {
          "0%": { opacity: "0", transform: "translateY(14px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
      },
      animationDelay: {
        75: "75ms",
        150: "150ms",
        225: "225ms",
        300: "300ms",
      },
    },
  },
  plugins: [],
};

export default config;
