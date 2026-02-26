import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{js,ts,jsx,tsx,mdx}', './components/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        ink: '#3D2A1A',
        slate: '#6E5440',
        brand: {
          cream: '#FFF8EE',
          300: '#E2BE93',
          600: '#C9843E',
          700: '#9E5A13',
          900: '#5A320C',
        },
      },
      boxShadow: {
        soft: '0 18px 45px -24px rgba(90, 50, 12, 0.38)',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        fadeUp: 'fadeUp 700ms ease-out forwards',
      },
    },
  },
  plugins: [],
};

export default config;
