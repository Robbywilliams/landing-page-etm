import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'media',
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#6C3FF5',
          2: '#9A7CFF',
          dark: '#5329D4',
        },
        night: {
          DEFAULT: '#150F33',
          surface: '#1E1744',
          border: '#2E2658',
        },
        ink: {
          DEFAULT: 'var(--ink)',
          muted: 'var(--mute)',
        },
        bg: {
          DEFAULT: 'var(--bg)',
        },
        card: {
          DEFAULT: 'var(--card)',
        },
        line: {
          DEFAULT: 'var(--line)',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        inter: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        display: ['var(--font-jakarta)', 'var(--font-inter)', 'system-ui', 'sans-serif'],
        heading: ['var(--font-jakarta)', 'var(--font-inter)', 'system-ui', 'sans-serif'],
        serif: ['var(--font-jakarta)', 'var(--font-inter)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'monospace'],
      },
      borderRadius: {
        button: '10px',
        card: '24px',
        'card-lg': '32px',
      },
      boxShadow: {
        elevation: '0 20px 40px -15px rgba(20, 16, 43, 0.07)',
        'elevation-dark': '0 20px 40px -15px rgba(0, 0, 0, 0.5)',
        glow: '0 0 60px -10px rgba(108, 63, 245, 0.35)',
      },
    },
  },
  plugins: [],
};

export default config;
