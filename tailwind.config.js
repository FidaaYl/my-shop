// tailwind.config.js

/** @type {import('tailwindcss').Config} */
module.exports = {
  // This enables dark mode based on the class set by next-themes
  darkMode: 'class',

  // This tells Tailwind to scan all these files for class names
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],

  // This is where we define our custom design system
  theme: {
    extend: {
      // 1. Add our custom "Outfit" font
      fontFamily: {
        sans: ['Outfit', 'sans-serif'],
      },
      // 2. Add our keyframes and animation for the marquee
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        marquee: 'marquee 40s linear infinite',
      },
    },
  },

  plugins: [],
};