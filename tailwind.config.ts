import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./components/**/*.{ts,tsx}', './app/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: 'rgb(var(--theme-ink) / <alpha-value>)',      // base: rich blue-black
        panel: 'rgb(var(--theme-panel) / <alpha-value>)',
        raised: 'rgb(var(--theme-raised) / <alpha-value>)',
        snow: 'rgb(var(--theme-snow) / <alpha-value>)',     // primary text
        smoke: 'rgb(var(--theme-smoke) / <alpha-value>)',    // secondary text
        signal: 'rgb(var(--theme-signal) / <alpha-value>)',   // focus + active state only
        line: 'var(--theme-line)',
      },
      fontFamily: {
        sans: ['Barlow', 'system-ui', 'sans-serif'],
        display: ['"Barlow Condensed"', 'Barlow', 'sans-serif'],
      },
      maxWidth: { site: '1760px' },
    },
  },
  plugins: [],
}
export default config
