import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        meyra: {
          bg: "#FFFFFF",
          text: "#193357",
          muted: "#977958",
          border: "#E3D4BB",
          sage: "#BC9D77",
          "sage-light": "#FAF7F2",
          copper: "#BC9D77",
        },
        night: {
          950: "#070F1C",
          900: "#0B1729",
          800: "#102039",
          700: "#16294A",
          600: "#1E365E",
        },
        gold: {
          DEFAULT: "#C9A96E",
          light: "#E8D5A8",
          deep: "#A8864C",
        },
        cream: {
          DEFAULT: "#F5EEE1",
          muted: "#B9AC94",
        },
      },
      fontFamily: {
        serif: ["Playfair Display", "Georgia", "serif"],
      },
      boxShadow: {
        soft: "0 4px 20px -2px rgba(25, 51, 87, 0.06)",
        card: "0 2px 12px rgba(25, 51, 87, 0.04)",
        modal: "0 10px 30px rgba(25, 51, 87, 0.12)",
        lux: "0 10px 30px -12px rgba(0, 0, 0, 0.55), inset 0 1px 0 rgba(232, 213, 168, 0.06)",
        glow: "0 0 0 1px rgba(201, 169, 110, 0.35), 0 12px 32px -10px rgba(201, 169, 110, 0.35)",
      },
    },
  },
  plugins: [],
};

export default config;
