/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "#0A0C10",
        surface: "#111318",
        border: "#1E2330",
        accent: "#00D4FF",
        accentGold: "#FFB800",
        accentGreen: "#00E5A0",
        accentRed: "#FF4757",
        accentOrange: "#FF6B35",
        text: "#E8EDF5",
        muted: "#6B7A99",
        card: "#13161F",
      },
      fontFamily: {
        serif: ["'Crimson Text'", "'Georgia'", "serif"],
        sans: ["'Inter'", "sans-serif"],
        mono: ["'Courier New'", "monospace"],
      }
    },
  },
  plugins: [],
}
