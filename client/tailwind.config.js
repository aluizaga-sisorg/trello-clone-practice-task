/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['Outfit', 'sans-serif'],
        body: ['DM Sans', 'sans-serif'],
      },
      colors: {
        void: {
          950: '#06060a',
          900: '#08080d',
          850: '#0b0b14',
          800: '#0f0f1a',
          750: '#131322',
          700: '#161628',
          650: '#1a1a30',
          600: '#1e1e38',
        },
        neon: {
          indigo: '#6366f1',
          cyan: '#06b6d4',
          green: '#22c55e',
          yellow: '#eab308',
          red: '#ef4444',
          purple: '#a855f7',
          orange: '#f97316',
          pink: '#ec4899',
        },
      },
      boxShadow: {
        'glow-indigo': '0 0 20px rgba(99, 102, 241, 0.15), 0 0 40px rgba(99, 102, 241, 0.05)',
        'glow-cyan': '0 0 20px rgba(6, 182, 212, 0.15), 0 0 40px rgba(6, 182, 212, 0.05)',
        'glow-sm': '0 0 10px rgba(99, 102, 241, 0.1)',
        'neon-hover': '0 0 15px rgba(99, 102, 241, 0.25), 0 0 30px rgba(6, 182, 212, 0.1)',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
      },
    },
  },
  plugins: [],
};
