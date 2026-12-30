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
        navy: {
          DEFAULT: "#071B3A",
          deep: "#041126",
          band: "#0B244B",
          card: "#0E2D5E",
          mid: "#113369",
          light: "#1C4687",
        },
        brandBlue: {
          DEFAULT: "#087BEE",
          dark: "#0664C4",
          light: "#47A3FF",
          soft: "#EBF5FF",
        },
        brandRed: {
          DEFAULT: "#D71920",
          dark: "#B51319",
          light: "#F2383F",
          soft: "#FEF1F2",
        },
        surface: {
          DEFAULT: "#F4F6F9",
          muted: "#D5E2F2",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "-apple-system", "sans-serif"],
        display: ["Montserrat", "Inter", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      boxShadow: {
        "navy-card":
          "0 18px 40px -16px rgba(2, 10, 24, 0.72), 0 1px 0 0 rgba(71, 163, 255, 0.14) inset",
        "navy-elevated":
          "0 26px 56px -18px rgba(2, 10, 24, 0.85), 0 0 0 1px rgba(8, 123, 238, 0.22)",
        "red-glow": "0 10px 28px -6px rgba(215, 25, 32, 0.6)",
        "blue-glow": "0 10px 28px -6px rgba(8, 123, 238, 0.5)",
      },
      keyframes: {
        "pulse-red": {
          "0%, 100%": {
            boxShadow: "0 0 0 0 rgba(215, 25, 32, 0.6)",
          },
          "50%": {
            boxShadow: "0 0 0 10px rgba(215, 25, 32, 0)",
          },
        },
        "beacon-ping": {
          "0%": {
            transform: "scale(1)",
            opacity: "0.9",
          },
          "75%, 100%": {
            transform: "scale(2.4)",
            opacity: "0",
          },
        },
      },
      animation: {
        "pulse-red": "pulse-red 2.2s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "beacon-ping": "beacon-ping 2.2s cubic-bezier(0, 0, 0.2, 1) infinite",
      },
    },
  },
  plugins: [],
};

export default config;
