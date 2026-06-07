/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        "on-secondary-fixed": "#221b0b",
        "surface": "#131313",
        "surface-tint": "#e9c349",
        "on-secondary-fixed-variant": "#4f4533",
        "secondary": "#d3c5ad",
        "on-tertiary-fixed-variant": "#474746",
        "primary-fixed": "#ffe088",
        "secondary-container": "#524835",
        "inverse-primary": "#735c00",
        "on-surface": "#e5e2e1",
        "on-secondary-container": "#c5b79f",
        "primary-fixed-dim": "#e9c349",
        "surface-container-lowest": "#0e0e0e",
        "on-secondary": "#382f1e",
        "on-primary-fixed-variant": "#574500",
        "on-tertiary-container": "#454544",
        "on-error": "#690005",
        "error": "#ffb4ab",
        "surface-container-highest": "#353534",
        "tertiary-fixed-dim": "#c8c6c5",
        "secondary-fixed-dim": "#d3c5ad",
        "on-primary": "#3c2f00",
        "on-primary-fixed": "#241a00",
        "tertiary-fixed": "#e5e2e1",
        "outline": "#99907c",
        "tertiary": "#d0cdcd",
        "tertiary-container": "#b4b2b2",
        "primary-container": "#d4af37",
        "outline-variant": "#4d4635",
        "on-error-container": "#ffdad6",
        "on-background": "#e5e2e1",
        "surface-container-low": "#1c1b1b",
        "inverse-on-surface": "#313030",
        "inverse-surface": "#e5e2e1",
        "error-container": "#93000a",
        "secondary-fixed": "#f0e0c8",
        "surface-variant": "#353534",
        "surface-dim": "#131313",
        "surface-bright": "#3a3939",
        "background": "#131313",
        "surface-container": "#201f1f",
        "on-surface-variant": "#d0c5af",
        "on-tertiary": "#313030",
        "surface-container-high": "#2a2a2a",
        "primary": "#f2ca50",
        "on-primary-container": "#554300",
        "on-tertiary-fixed": "#1c1b1b"
      },
      borderRadius: {
        "DEFAULT": "0.125rem",
        "lg": "0.25rem",
        "xl": "0.5rem",
        "full": "9999px"
      },
      spacing: {
        "unit": "8px",
        "margin-mobile": "24px",
        "container-max": "1440px",
        "gutter": "32px",
        "margin-desktop": "80px"
      },
      fontFamily: {
        "display": ["Playfair Display", "serif"],
        "body": ["Inter", "sans-serif"]
      }
    },
  },
  plugins: [],
}
