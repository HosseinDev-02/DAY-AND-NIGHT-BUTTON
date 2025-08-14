/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./public/**/*.{html,js}"],
  theme: {
    extend: {
      keyframes: {
        star: {
          '0%': { opacity: '0.4' },
          '100%': { opacity: '1'},
        }
      }
    },
  },
  plugins: [],
}
