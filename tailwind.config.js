/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    fontFamily: {
      sans: [
        '"GeistMono"',
        '"JetBrains Mono"',
        '"Fira Code"',
        '"Monaco"',
        '"Cascadia Code"',
        "monospace",
      ],
      mono: [
        '"GeistMono"',
        '"JetBrains Mono"',
        '"Fira Code"',
        '"Monaco"',
        '"Cascadia Code"',
        "monospace",
      ],
    },
    // Single source of truth. `backgroundColor`/`textColor` are deliberately
    // NOT overridden separately - when they were, keys missing from them (blue,
    // white) silently produced no CSS at all.
    colors: {
      // Accent: azure rather than indigo, so it sits in the same hue family as
      // the page background (~193deg) instead of fighting it.
      blue: {
        600: "#0369a1",
        700: "#075985",
        800: "#0c4a6e",
      },
      white: "#ffffff",
      page: "#bbdce5",
      primary: "#0f1724",
      secondary: "#334155",
      tertiary: "#4a5a6e",
      // Cards read as a lighter tone of the page, not stark white cutouts.
      surface: "#f7fbfc",
      "surface-hover": "#e4eff3",
      // Dedicated border tone: darker than the page, so edges actually show.
      line: "#8ab5c4",
    },
    spacing: {
      0: "0",
      // Semantic scale - use these for layout, padding and gaps.
      xs: "0.25rem",
      sm: "0.5rem",
      md: "1rem",
      lg: "1.5rem",
      xl: "2rem",
      "2xl": "3rem",
      "3xl": "4rem",
      "4xl": "5rem",
      "5xl": "6rem",
      "6xl": "8rem",
      // Numeric steps, kept for fine adjustments (hover lifts, hairlines).
      px: "1px",
      0.5: "0.125rem",
      1: "0.25rem",
      1.5: "0.375rem",
      2: "0.5rem",
      2.5: "0.625rem",
      4: "1rem",
    },
    borderRadius: {
      DEFAULT: "0.25rem",
      sm: "0.25rem",
      md: "0.375rem",
      lg: "0.5rem",
      xl: "0.75rem",
      "2xl": "1rem",
      full: "9999px",
    },
    boxShadow: {
      sm: "0 1px 2px 0 rgba(12, 13, 14, 0.04)",
      md: "0 4px 12px rgba(12, 13, 14, 0.06)",
      lg: "0 8px 30px rgba(12, 13, 14, 0.08)",
      xl: "0 20px 40px rgba(12, 13, 14, 0.08)",
    },
    transitionDuration: {
      fast: "150ms",
      normal: "250ms",
      slow: "350ms",
    },
    zIndex: {
      dropdown: "1000",
      sticky: "1020",
      fixed: "1030",
      "modal-backdrop": "1040",
      modal: "1050",
      popover: "1060",
      tooltip: "1070",
      toast: "1080",
    },
  },
  plugins: [],
};
