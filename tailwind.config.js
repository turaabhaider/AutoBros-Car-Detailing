/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        studio: "#080808",
        surface: "#111111",
        card: "#181818",
        racing: "#E32636",
        silver: "#C4C4C4",
        muted: "#A0A0A0",
        line: "#292929",
      },
      fontFamily: {
        heading: ["'Space Grotesk'", "'Sora'", "sans-serif"],
        body: ["'Inter'", "sans-serif"],
      },
    },
  },
  plugins: [],
};