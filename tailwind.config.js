/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#0B1220",
        surface: "#121A2B",
        surface2: "#182238",
        signal: "#E8A33D",
        teal: "#4FD1C5",
        ivory: "#E6E8EE",
        muted: "#8B93A7",
        line: "#243049",
      },
      fontFamily: {
        display: ["var(--font-grotesk)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
        body: ["var(--font-inter)", "sans-serif"],
      },
    },
  },
  plugins: [],
};
