const token = (name) => `rgb(var(--${name}) / <alpha-value>)`;

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: { sans: ['"Mona Sans"', 'system-ui', 'sans-serif'] },
      colors: {
        base: token('base'),
        raised: token('raised'),
        line: token('line'),
        ink: token('ink'),
        soft: token('soft'),
      },
    },
  },
  plugins: [],
};
