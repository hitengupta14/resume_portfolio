/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['system-ui', 'Inter', 'ui-sans-serif', 'sans-serif']
      },
      colors: {
        accent: {
          DEFAULT: '#22d3ee'
        }
      },
      boxShadow: {
        'glow-accent': '0 0 40px rgba(34, 211, 238, 0.35)'
      }
    }
  },
  plugins: []
};


