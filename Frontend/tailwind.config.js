/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        canvas: '#FAF9F7',
        surface: '#FFFFFF',
        subtle: '#F2F0EC',
        line: '#E5E2DC',
        'line-strong': '#CFCAC1',
        ink: '#171614',
        'ink-secondary': '#57534E',
        'ink-muted': '#78716C',
        accent: '#C2410C',
        'accent-hover': '#9A3412',
        'accent-soft': '#FFF7ED',
        'accent-border': '#FED7AA',
        // Legacy aliases kept so nothing breaks unexpectedly
        'primary-dark': '#171614',
        'primary-light': '#F2F0EC',
        secondary: '#E5E2DC',
        neutral: '#E5E2DC',
      },
      fontFamily: {
        sans: ['"DM Sans"', 'system-ui', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'sans-serif'],
        serif: ['"Instrument Serif"', 'Georgia', 'serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      borderRadius: {
        DEFAULT: '6px',
      },
      boxShadow: {
        card: '0 1px 2px rgba(23, 22, 20, 0.04)',
        popover: '0 12px 32px -8px rgba(23, 22, 20, 0.14), 0 2px 6px rgba(23, 22, 20, 0.05)',
        modal: '0 24px 60px -12px rgba(23, 22, 20, 0.25)',
      },
      screens: {
        xs: '475px',
      },
    },
  },
  plugins: [],
};
