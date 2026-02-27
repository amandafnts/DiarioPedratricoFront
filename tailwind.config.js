/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'sidebar': {
          900: 'oklch(21% 0.034 264.665)',
          200: 'oklch(80.9% 0.119 264.665)',
        },
        'card': {
          300: 'oklch(77.7% 0.152 181.912)',
          50: 'oklch(96.4% 0.015 181.912)',
        },
        'btn-save': {
          600: 'oklch(60% 0.118 184.704)',
          300: 'oklch(77.7% 0.055 184.704)',
        },
        'btn-cancel': {
          600: 'oklch(43.9% 0 0)',
          300: 'oklch(68.3% 0 0)',
        },
        'btn-home': {
          400: 'oklch(76.9% 0.159 53.601)',
          100: 'oklch(95.4% 0.038 75.164)',
        },
        'header': {
          700: 'oklch(51.1% 0.096 186.391)',
          100: 'oklch(95.4% 0.038 75.164)',
        },
        'text': {
          950: 'oklch(27.7% 0.046 192.524)',
          900: 'oklch(40.8% 0.123 38.172)',
        },
        'teal': {
          950: 'oklch(27.7% 0.046 192.524)',
        },
        'page-bg': 'oklch(97.9% 0.021 166.113)',
      },
    },
  },
  plugins: [],
}
