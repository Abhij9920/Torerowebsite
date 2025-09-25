/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Torero blue palette mapping
        'brand-background': '#FFFFFF',      // white surfaces (unchanged)
        'brand-primary-dark': '#1d4ed8',    // darker blue for hovers (blue-700)
        'brand-primary': '#2563eb',         // Primary Torero blue (blue-600)
        'brand-primary-light': '#3b82f6',   // lighter blue accent (blue-500)
        'brand-primary-lighter': '#dbeafe', // subtle blue-tinted bg (blue-100)
        'brand-secondary': '#2563eb',       // align secondary to blue accents
        'brand-accent': '#2563eb',          // unify accents to brand blue
        'brand-text-dark': '#000000',       // black for headings (unchanged)
        'brand-text-light': '#2F2F2F',      // dark gray for body (unchanged)
        'brand-text-white': '#FFFFFF',      // white text (unchanged)
        'brand-text-muted': '#6B7280',      // neutral muted (unchanged)
        'brand-subtle-bg': '#F6F7F7',       // light gray section bg (unchanged)
        'brand-divider': '#EAEAEA',         // light border (unchanged)
        'brand-success': '#2DB742',         // keep success green (unchanged)
      },
      fontFamily: {
        sans: ['"Work Sans"', 'sans-serif'],
        'open-sans': ['"Open Sans"', 'sans-serif'],
        roboto: ['"Roboto"', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
