/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: "#FBF8F2",
        "deep-green": "#00521A",
        "ink-green": "#1D2E23",
        leaf: "#4BAE44",
        "pale-green": "#C7ED9F",
        sand: "#F2EBD9",
        orange: "#F47E28",
        yellow: "#F6CE40",
      },
      fontFamily: {
        heading: ["var(--font-figtree)", "sans-serif"],
        accent: ["var(--font-fraunces)", "serif"],
      },
      fontSize: {
        hero: ["84px", { lineHeight: "0.95" }],
        "hero-mobile": ["44px", { lineHeight: "0.98" }],
        h1: ["64px", { lineHeight: "1.05" }],
        h2: ["48px", { lineHeight: "1.08" }],
        // overridden so no text on the site renders below 14px, mobile included
        xs: ["14px", { lineHeight: "1.4" }],
      },
      borderRadius: {
        DEFAULT: "6px",
        card: "6px",
      },
      maxWidth: {
        content: "1150px",
      },
      spacing: {
        section: "100px",
        "section-lg": "140px",
      },
      boxShadow: {
        none: "none",
      },
    },
  },
  plugins: [],
};
