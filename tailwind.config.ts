import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/data/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: "1rem",
        sm: "1.25rem",
        lg: "2rem",
      },
      screens: {
        "2xl": "1180px",
      },
    },
    extend: {
      colors: {
        abyss: {
          950: "#050506",
          900: "#09090b",
          850: "#0d0d10",
          800: "#121216",
        },
        crimson: {
          50: "#fff1f4",
          100: "#ffe0e8",
          300: "#ff8aa2",
          500: "#ff244f",
          600: "#e0113d",
          700: "#a40727",
          900: "#470712",
        },
        bone: {
          50: "#f7f3f3",
          100: "#eee8e9",
          300: "#cfc4c6",
          500: "#9f9698",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)"],
        mono: ["var(--font-mono)"],
      },
      fontSize: {
        "display-xl": ["clamp(2.85rem, 6vw, 5.6rem)", { lineHeight: "0.9", letterSpacing: "0" }],
        display: ["clamp(3rem, 7vw, 5.5rem)", { lineHeight: "0.9", letterSpacing: "0" }],
        section: ["clamp(2.2rem, 5vw, 4.5rem)", { lineHeight: "0.95", letterSpacing: "0" }],
        lead: ["clamp(1rem, 1.6vw, 1.25rem)", { lineHeight: "1.7" }],
      },
      boxShadow: {
        crimson: "0 0 32px rgba(255, 36, 79, 0.24)",
        panel: "0 24px 80px rgba(0, 0, 0, 0.42)",
      },
      backgroundImage: {
        "kinetic-grid":
          "linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px)",
        "crimson-radial":
          "radial-gradient(circle at 78% 12%, rgba(255,36,79,0.14), transparent 32rem), radial-gradient(circle at 8% 86%, rgba(164,7,39,0.20), transparent 28rem)",
      },
    },
  },
  plugins: [],
};

export default config;
