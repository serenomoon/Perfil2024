/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./App.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
    "./app/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        salmon: "#f8615a",
        mostaza: "#ffd868",
        rojito: "#ec4b43",
      },
      fontFamily: {
        sacramento: ["Sacramento", "sans-serif"],
        marriweather: ["Merriweather-Italic", "sans-serif"],
      },
    },
  },
  plugins: [],
};
