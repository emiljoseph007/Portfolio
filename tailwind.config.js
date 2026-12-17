/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        beige: {
          canvas: '#F2EFE9',
          cream: '#FAF8F4',
          sand: '#E6E1D6',
        },
        olive: {
          deep: '#1C261B',
          primary: '#3B4F33',
          hover: '#2C3C26',
          muted: '#4F5D4A',
          sage: '#C8D6AE',
          card: '#273525',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      borderColor: {
        hairline: 'rgba(28, 38, 27, 0.14)',
        'hairline-dark': 'rgba(242, 239, 233, 0.14)',
      },
    },
  },
  plugins: [],
};
