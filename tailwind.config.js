/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        inter: ['Inter', 'sans-serif'],
      },
      colors: {
        'bg-primary': '#0A0A0A',
        'bg-surface': '#141414',
        'bg-elevated': '#1E1E1E',
        'fg-primary': '#FAFAFA',
        'accent': '#E8B86D',
        'accent-hover': '#F0C581',
      },
      animation: {
        'bounce-slow': 'bounce 1.5s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
