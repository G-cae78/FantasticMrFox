import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Pulled from the Fabec logo: dark navy field, muted gold wordmark,
        // brighter goldenrod for the mark's stripes and "Hydraulics" script.
        navy: "#1B2340",
        navy2: "#242D52",
        navydeep: "#141A30",
        gold: "#C9A227",
        goldlight: "#E3C15C",
        goldmuted: "#A9903F",
        cream: "#F2EEDD",
        cream2: "#E8E1C6",
        ink: "#20223A",
        rust: "#8B3A2F",
      },
      fontFamily: {
        display: ["var(--font-playfair)", "serif"],
        body: ["var(--font-inter)", "sans-serif"],
        mono: ["var(--font-plex-mono)", "monospace"],
      },
      backgroundImage: {
        "diamond-plate":
          "repeating-linear-gradient(45deg, rgba(255,255,255,0.02) 0px, rgba(255,255,255,0.02) 1px, transparent 1px, transparent 8px)",
      },
      letterSpacing: {
        widest2: "0.2em",
      },
    },
  },
  plugins: [],
};
export default config;

