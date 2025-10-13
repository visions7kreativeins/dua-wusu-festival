// tailwind.config.js (extend)
module.exports = {
  // ...content
  theme: {
    extend: {
      fontFamily: {
        afronik:["afronik,san-serif"], // afronik loaded via a link tag in _document.js
        poppins: ["Poppins", "sans-serif"], // poppins loaded via next/font in MediaPreview.js
        body: ["Poppins", "sans-serif"], // poppins loaded via next/font
      },
      colors: {
        'royal-blue': '#123C69',
        'palm-gold': '#C49B32',
        'coral-flame': '#E76F51',
        'palm-green': '#2E7D32',
        'sand-ivory': '#FAF8F2',
        'cocoa-brown': '#3C2F2F',
      },
    },
  },
};
