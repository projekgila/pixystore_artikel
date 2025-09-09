/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: '#48137C',
        secondary: '#4F0E95',
        accent: '#762CB3',
        highlight: '#A637D6',
      },
    },
  },
  plugins: [],
};