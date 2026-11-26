/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: { DEFAULT: '#141414', soft: '#292929', black: '#0b0f0e' },
        muted: '#8f8f8f',
        body: '#666666',
        subtle: '#7a7a7a',
        'text-2': '#525252',
        'text-3': '#333333',
        line: '#e6e6e6',
        'line-strong': '#b8b8b8',
        surface: '#f2f2f2',
        chip: '#ebebeb',
        track: '#e4e9ee',
        star: '#ffa439',
        'bar-dark': '#383838',
      },
      fontFamily: {
        sans: ['"Clash Grotesk"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['Raleway', '"Clash Grotesk"', 'ui-sans-serif', 'sans-serif'],
      },
      maxWidth: { page: '1200px' },
      keyframes: {
        'toast-in': {
          from: { opacity: '0', transform: 'translateY(8px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        shimmer: {
          '100%': { transform: 'translateX(100%)' },
        },
      },
      animation: {
        'toast-in': 'toast-in 200ms ease-out',
        shimmer: 'shimmer 1.4s infinite',
      },
    },
  },
  plugins: [],
};
