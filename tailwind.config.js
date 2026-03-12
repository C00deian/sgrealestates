/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      screens: {
        md: "920px",
      },
      colors: {
        ink: "#0d141a",
        copy: "#56585e",
        brown: "#261F1F",
        cardBlue: "#416BD7",
        footer: "#E5525F",
        sectionGray: "#f4f4f4",
      },
      fontFamily: {
        sans: ["Open Sans", "sans-serif"],
        nav: ["DM Sans", "sans-serif"],
      },
      boxShadow: {
        none: "0 0 #0000",
      },
    },
  },
  plugins: [],
};
