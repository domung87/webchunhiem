/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#eef6ff',
          100: '#e0edff',
          200: '#c1dcff',
          300: '#92c3ff',
          400: '#5ca0ff',
          500: '#337aff',
          600: '#1e60d5',
          700: '#1349b0',
          800: '#143c8d',
          900: '#163471',
          950: '#102147',
        },
      },
      fontFamily: {
        sans: ['"Be Vietnam Pro"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'soft': '0 4px 20px -2px rgba(30, 96, 213, 0.08), 0 2px 6px -1px rgba(0, 0, 0, 0.04)',
        'card': '0 10px 30px -5px rgba(30, 96, 213, 0.1), 0 4px 10px -2px rgba(0, 0, 0, 0.03)',
        'glow': '0 0 25px rgba(30, 96, 213, 0.35)',
      }
    },
  },
  plugins: [],
}
