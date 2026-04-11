import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Brand
        primary:   '#22c55e',
        'primary-dim': '#16a34a',
        // Backgrounds
        base:      '#0a0a0a',
        surface:   '#0d0d0d',
        elevated:  '#111111',
        border:    '#1a1a1a',
        'border-dim': '#333333',
        // Text
        'text-primary':   '#e5e5e5',
        'text-secondary': '#a1a1aa',
        'text-muted':     '#52525b',
        'text-dim':       '#3f3f46',
        // Accents
        'accent-ai':      '#6366f1',
        'accent-voice':   '#ef4444',
        'accent-funding': '#0d1f13',
        'accent-addon':   '#f59e0b',
      },
      fontFamily: {
        sans: ['-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
      },
      borderRadius: {
        sm: '6px', DEFAULT: '8px', md: '10px', lg: '12px', xl: '16px',
      },
    },
  },
  plugins: [],
}

export default config
