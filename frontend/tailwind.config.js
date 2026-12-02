/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        dark: {
          950: '#04060a',
          900: '#070a11',
          850: '#0c101c',
          800: '#121829',
          750: '#1a2238',
          700: '#232e4a',
        },
        studio: {
          ink: '#0F172A',
          muted: '#475569',
          subtle: '#64748B',
          teal: '#0F6254',
          tealHover: '#0B4D42',
          tealText: '#0D7A68',
          plum: '#8E2D4F',
          bg: '#FAFBFC',
          darkBg: '#090C12',
          darkCard: '#111622',
        },
        brand: {
          green: '#10b981',
          neon: '#00ff88',
          emerald: '#059669',
          darkgreen: '#064e3b',
          glow: 'rgba(16, 185, 129, 0.25)',
        }
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'Fira Code', 'monospace'],
      },
      boxShadow: {
        'editorial': '0 18px 50px -15px rgba(15, 23, 42, 0.08), 0 4px 16px -4px rgba(15, 23, 42, 0.04)',
        'editorial-hover': '0 24px 60px -15px rgba(15, 23, 42, 0.13), 0 8px 24px -6px rgba(15, 98, 84, 0.08)',
        'glow-green': '0 0 25px -5px rgba(16, 185, 129, 0.35)',
        'glow-green-sm': '0 0 15px -3px rgba(16, 185, 129, 0.25)',
        'card-dark': '0 10px 30px -10px rgba(0, 0, 0, 0.5)',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'green-gradient': 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
        'glass-gradient': 'linear-gradient(135deg, rgba(255, 255, 255, 0.05) 0%, rgba(255, 255, 255, 0.01) 100%)',
      }
    },
  },
  plugins: [],
}
