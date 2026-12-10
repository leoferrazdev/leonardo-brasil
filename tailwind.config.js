/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        // Tema dual controlado por CSS variables: Claro estilo Google por padrão (:root) e Escuro (#080d18) em html.dark.
        ink: "rgb(var(--lb-ink) / <alpha-value>)",
        panel: "rgb(var(--lb-panel) / <alpha-value>)",
        "panel-2": "rgb(var(--lb-panel-2) / <alpha-value>)",
        "ink-card": "rgb(var(--lb-ink-card) / <alpha-value>)",
        line: "rgb(var(--lb-line) / var(--lb-line-alpha))",
        "line-strong": "rgb(var(--lb-line-strong) / var(--lb-line-strong-alpha))",
        text: "rgb(var(--lb-text) / <alpha-value>)",
        "text-muted": "rgb(var(--lb-muted) / <alpha-value>)",
        muted: "rgb(var(--lb-muted) / <alpha-value>)",
        accent: {
          DEFAULT: "rgb(var(--lb-accent) / <alpha-value>)",
          600: "rgb(var(--lb-accent-600) / <alpha-value>)",
          500: "rgb(var(--lb-accent-500) / <alpha-value>)",
          400: "rgb(var(--lb-accent-400) / <alpha-value>)",
          300: "rgb(var(--lb-accent-300) / <alpha-value>)",
        },
        gold: {
          DEFAULT: "rgb(var(--lb-gold) / <alpha-value>)",
          600: "rgb(var(--lb-gold-600) / <alpha-value>)",
          500: "rgb(var(--lb-gold-500) / <alpha-value>)",
          400: "rgb(var(--lb-gold-400) / <alpha-value>)",
          300: "rgb(var(--lb-gold-300) / <alpha-value>)",
        },
        gblue: "#1a73e8",
        gred: "#ea4335",
        gyellow: "#fbbc04",
        ggreen: "#188038",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "-apple-system", "Segoe UI", "Roboto", "sans-serif"],
      },
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
  ],
};
