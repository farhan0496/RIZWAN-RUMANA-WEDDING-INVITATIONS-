import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        burgundy: { 950: "#1a0710", 900: "#240a17", 800: "#2e0f1e" },
        gold: { 300: "#d4b87a", 400: "#c9a96a", 500: "#b8935a", 600: "#9b7a45" },
        champagne: { 100: "#f5efe0", 300: "#e8dcc4" },
        ivory: { 50: "#fcfaf8", 100: "#f5efe0" },
        wine: "#2a0e1a",
      },
      fontFamily: {
        serif: ["var(--font-cormorant)", "Cormorant Garamond", "Georgia", "serif"],
        sans: ["var(--font-manrope)", "Manrope", "system-ui", "sans-serif"],
        arabic: ["var(--font-arabic)", "Amiri", "serif"],
      },
    },
  },
  plugins: [],
};
export default config;