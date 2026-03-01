/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#0A0A14',
        accent: '#7B61FF',
        background: '#F0EFF4',
        dark: '#18181B',
        'text-light': '#E8E6F0'
      },
      fontFamily: {
        sora: ['Sora', 'sans-serif'],
        instrument: ['"Instrument Serif"', 'serif'],
        fira: ['"Fira Code"', 'monospace']
      }
    },
  },
  plugins: [],
}
