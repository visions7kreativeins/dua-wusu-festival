/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: [
    "./src/app/**/*.{js,jsx,ts,tsx}",
    "./src/components/**/*.{js,jsx,ts,tsx}",
    "./src/data/**/*.{js,json}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#E03E36", // Vibrant cultural red
        accent: "#FBB13C",  // Golden yellow
        earth: "#8B5E3C",   // Earth brown
        sand: "#D9A066",    // Soft sand tone
      },
      fontFamily: {
        display: ["'Sankofa Display'", "cursive"],
        sans: ["Inter", "sans-serif"],
      },
      boxShadow: {
        soft: "0 4px 14px rgba(0,0,0,0.1)",
        glow: "0 0 10px rgba(224, 62, 54, 0.3)",
      },
      borderRadius: {
        xl: "1rem",
        "2xl": "1.5rem",
      },
    },
  },
  plugins: [],
};
