import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#FF003C',
          hover: '#E60036',
          active: '#C2002E',
          subtle: '#FFF1F3',
          50: '#FFF1F3',
          100: '#FFE1E6',
          500: '#FF003C',
          600: '#E60036',
          700: '#C2002E',
        },
        carbon: {
          DEFAULT: '#141414',
          subtle: '#18181B',
          black: '#0B0B0C',
        },
        ivory: {
          DEFAULT: '#F8F6F2',
          cream: '#F2EFE9',
        },
        surface: {
          DEFAULT: '#FFFFFF',
          hover: '#FAFAFA',
          pressed: '#F4F4F5',
          muted: '#F8F6F2',
          inverse: '#141414',
        },
        border: {
          subtle: '#E4E4E7',
          DEFAULT: '#E5E5E5',
          strong: '#A1A1AA',
          focus: '#FF003C',
        },
      },
      fontFamily: {
        heading: ['"Instrument Sans"', 'sans-serif'],
        display: ['"Instrument Sans"', 'sans-serif'],
        anek: ['"Instrument Sans"', 'sans-serif'],
        cabinet: ['"Instrument Sans"', 'sans-serif'],
        bricolage: ['"Instrument Sans"', 'sans-serif'],
        clash: ['"Instrument Sans"', 'sans-serif'],
        instrument: ['"Instrument Sans"', 'sans-serif'],
        manrope: ['"Manrope"', 'sans-serif'],
        body: ['"Instrument Sans"', 'sans-serif'],
        serif: ['"Instrument Serif"', 'Georgia', 'serif'],
        'v3-display': ['"Anek Latin"', 'sans-serif'],
        'v3-body': ['"Inter"', 'sans-serif'],
      },
      spacing: {
        '4.5': '1.125rem',
        '18': '4.5rem',
        '30': '7.5rem',
      },
      maxWidth: {
        'content': '1320px',
        'reading': '65ch',
      },
      borderRadius: {
        'sm': '4px',
        'md': '8px',
        'lg': '12px',
        'xl': '16px',
      },
      boxShadow: {
        'subtle': '0 1px 3px rgba(0, 0, 0, 0.04)',
        'card': '0 4px 12px rgba(0, 0, 0, 0.05)',
        'floating': '0 12px 32px rgba(0, 0, 0, 0.08)',
      },
      transitionTimingFunction: {
        'cinematic': 'cubic-bezier(0.16, 1, 0.3, 1)',
        'standard': 'cubic-bezier(0.2, 0.0, 0.2, 1)',
      },
    },
  },
  plugins: [],
};

export default config;
