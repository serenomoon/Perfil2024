/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./features/**/*.{js,jsx,ts,tsx}",
    "./shared/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        salmon: "#f8615a",
        mostaza: "#ffd868",
        rojito: "#ec4b43",
        parchment: "#FAF6EE",
        cream: "#F2EADB",
        forest: "#2C4A3E",
        "forest-dark": "#1F362D",
        "forest-soft": "#3E6354",
        ink: "#262D2A",
        "ink-muted": "#57615C",
        twilight: "#0D1326",
        "sky-mist": "#6FAEE8",
        sage: "#5D8A66",
        "gold-soft": "#F5C96B",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        ink: ["var(--font-ink)", "Georgia", "serif"],
        sacramento: ["var(--font-sacramento)", "cursive", "sans-serif"],
        merriweather: ["var(--font-merriweather)", "Georgia", "serif"],
      },
      boxShadow: {
        ghibli: "0 10px 30px -10px rgba(31, 54, 45, 0.12)",
        "ghibli-lg": "0 20px 45px -15px rgba(31, 54, 45, 0.20)",
      },
    },
  },
  plugins: [],
};
