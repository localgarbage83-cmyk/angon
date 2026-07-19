import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        mono: ['JetBrains Mono', 'monospace'],
        bengali: ['SolaimanLipi', 'Noto Sans Bengali', 'sans-serif'],
      },
      colors: {
        parchment: '#FAF6F1',
        ink: '#2C2416',
        clay: '#C4A882',
        'clay-light': '#E8DCC8',
        'clay-dark': '#8B7355',
        moss: '#5B6E4E',
        'moss-light': '#7A8F6B',
        'moss-dark': '#3A4A30',
        terracotta: '#B5654A',
        'terracotta-light': '#D4907A',
        'terracotta-dark': '#8A3D28',
      },
      lineHeight: {
        'relaxed-bengali': '2.2',
        'loose-bengali': '2.6',
      },
    },
  },
  plugins: [require('@tailwindcss/typography')],
};

export default config;
