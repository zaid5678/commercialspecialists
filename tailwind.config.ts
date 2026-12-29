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
        obsidian: "#0A0A0B",
        graphite: "#121214",
        gunmetal: "#18181B",
        steel: "#27272A",
        electric: {
          DEFAULT: "#39FF14",
          bright: "#65FF00",
          dark: "#26C90A",
          glow: "rgba(57, 255, 20, 0.35)",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "-apple-system", "sans-serif"],
        display: ["Montserrat", "Inter", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      boxShadow: {
        "electric-sm": "0 0 18px -4px rgba(57, 255, 20, 0.45)",
        "electric-md": "0 0 32px -4px rgba(57, 255, 20, 0.5)",
        "electric-lg": "0 0 50px -8px rgba(57, 255, 20, 0.45)",
        "card-dark": "0 20px 50px -20px rgba(0, 0, 0, 0.85)",
      },
      keyframes: {
        "pulse-electric": {
          "0%, 100%": {
            boxShadow: "0 0 0 0 rgba(57, 255, 20, 0.6)",
          },
          "50%": {
            boxShadow: "0 0 0 10px rgba(57, 255, 20, 0)",
          },
        },
        "beacon-ping": {
          "0%": {
            transform: "scale(1)",
            opacity: "0.85",
          },
          "75%, 100%": {
            transform: "scale(2.4)",
            opacity: "0",
          },
        },
      },
      animation: {
        "pulse-electric": "pulse-electric 2.4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "beacon-ping": "beacon-ping 2.2s cubic-bezier(0, 0, 0.2, 1) infinite",
      },
    },
  },
  plugins: [],
};

export default config;
