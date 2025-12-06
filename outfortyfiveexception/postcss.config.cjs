/** @type {import('postcss-load-config').Config} */
module.exports = {
  plugins: [
    // This MUST be '@tailwindcss/postcss' for Tailwind CSS v4.x
    require('@tailwindcss/postcss'),
    
    // Autoprefixer is necessary for handling vendor prefixes
    require('autoprefixer'),
  ],
}
