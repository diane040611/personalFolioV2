import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50:  '#f3f6fa',
          100: '#e1e8f1',
          200: '#c3d0e3',
          300: '#94a9c9',
          400: '#5f7ba6',
          500: '#34517f',
          600: '#234069',
          700: '#173257',
          800: '#0B1F3A', // navy
          900: '#07152a',
        },
        accent: {
          50:  '#f3f6fa',
          100: '#e1e8f1',
          200: '#c3d0e3',
          300: '#94a9c9',
          400: '#2a4470',
          500: '#0B1F3A', // dark navy
          600: '#0B1F3A',
          700: '#07152a',
          800: '#050f1d',
          900: '#030a14',
        },
      },
      animation: {
        'gradient': 'gradient 8s linear infinite',
        'float': 'float 6s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        gradient: {
          '0%, 100%': {
            'background-size': '200% 200%',
            'background-position': 'left center'
          },
          '50%': {
            'background-size': '200% 200%',
            'background-position': 'right center'
          },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        glow: {
          '0%': { boxShadow: '0 0 5px rgba(96, 165, 250, 0.5)' },
          '100%': { boxShadow: '0 0 20px rgba(96, 165, 250, 0.8), 0 0 30px rgba(96, 165, 250, 0.6)' },
        },
      },
      fontFamily: {
        sans: ['var(--font-roboto)', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
export default config


