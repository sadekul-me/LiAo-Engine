/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        liaoBlue: '#00d2ff',
        liaoPurple: '#9d50bb',
      },
    },
  },
  plugins: [],
}