/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    // Specify all files that should be scanned for Tailwind classes
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
