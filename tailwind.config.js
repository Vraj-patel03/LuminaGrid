/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}", "./public-website/**/*.{js,jsx}", "./shared-ui/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        emerald: "#0E4D47",
        gold: "#8C6A1F",
        ink: "#101211",
        paper: "#F7F8F6",
      },
    },
  },
  plugins: [],
};
