/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        "royal-blue": "#123C69",
        "palm-gold": "#C49B32",
        "coral-flame": "#E76F51",
        "palm-green": "#2E7D32",
        "sand-ivory": "#F4EDE1",
        "cocoa-brown": "#3B2314",
      },
      fontFamily: {
        afronik: ["Afronik", "sans-serif"],
        poppins: ["Poppins", "sans-serif"],
      },
    },
  },
  plugins: [],
};
