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
          dark: "#041126",
          mid: "#0D2954",
          light: "#163A70",
        },
        brandBlue: {
          DEFAULT: "#087BEE",
          dark: "#0664C4",
          light: "#3B9BFF",
          soft: "#EBF5FF",
        },
        brandRed: {
          DEFAULT: "#D71920",
          dark: "#B51319",
          light: "#EF333A",
          soft: "#FEF1F2",
        },
        surface: {
          DEFAULT: "#F4F6F9",
          alt: "#E9EEF5",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "-apple-system", "sans-serif"],
        display: ["Montserrat", "Inter", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      boxShadow: {
        "card-soft":
          "0 10px 30px -10px rgba(7, 27, 58, 0.08), 0 2px 6px -1px rgba(7, 27, 58, 0.04)",
        "card-elevated":
          "0 24px 48px -16px rgba(7, 27, 58, 0.16), 0 6px 14px -4px rgba(7, 27, 58, 0.06)",
        "red-glow": "0 10px 28px -6px rgba(215, 25, 32, 0.55)",
        "blue-glow": "0 10px 28px -6px rgba(8, 123, 238, 0.45)",
      },
      keyframes: {
        "pulse-red": {
          "0%, 100%": {
            boxShadow: "0 0 0 0 rgba(215, 25, 32, 0.55)",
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
