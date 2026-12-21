import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "../shared/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Apple × Samsung Design System Palette
        canvas: "#F1F5F0",
        surface: {
          DEFAULT: "#FFFFFF",
          subtle: "#E7EEE8",
          card: "#FFFFFF",
          dark: "#141414",
          "dark-card": "#1C1C1E",
          "dark-elevated": "#242426",
          border: "#D5E0D7",
        },
        content: {
          primary: "#172A20",
          secondary: "#51645A",
          tertiary: "#697A70",
          inverse: "#F5F5F7",
          "inverse-muted": "#A1A1A6",
        },
        line: {
          subtle: "#E5E5EA",
          DEFAULT: "#D2D2D7",
          dark: "#2C2C2E",
        },
        accent: {
          DEFAULT: "#005A96",
          hover: "#004B7D",
          dark: "#003E68",
          subtle: "#EAF2F8",
          soft: "rgba(0, 90, 150, 0.08)",
          ring: "rgba(0, 90, 150, 0.25)",
        },
        success: {
          DEFAULT: "#24633B",
          soft: "#EAF3EC",
        },
        warning: {
          DEFAULT: "#805A00",
          soft: "#F8F1DF",
        },
        info: {
          DEFAULT: "#005A96",
          soft: "#EAF2F8",
        },
        cream: {
          50: "#F1F5F0",
          100: "#E7EEE8",
          200: "#D5E0D7",
          300: "#C3D0C6",
          400: "#A7B8AC",
          500: "#718376",
        },
        nepal: {
          teal: {
            DEFAULT: "#2E7D32",
            light: "#3D8C46",
            dark: "#21652A",
            deep: "#184D20",
            soft: "#EAF3EC",
          },
          emerald: {
            DEFAULT: "#24633B",
            light: "#2E7D4A",
            dark: "#184D30",
            soft: "#EAF3EC",
          },
          coral: {
            DEFAULT: "#172A20",
            light: "#51645A",
            dark: "#102019",
            soft: "#E7EEE8",
          },
          amber: {
            DEFAULT: "#805A00",
            light: "#9B710D",
            dark: "#634500",
            soft: "#F8F1DF",
          },
          navy: "#172A20",
          slate: "#51645A",
          muted: "#697A70",
          sand: "#E7EEE8",
        },
      },
      fontFamily: {
        sans: [
          "-apple-system",
          "BlinkMacSystemFont",
          '"SF Pro Display"',
          '"SF Pro Text"',
          '"Inter"',
          '"Helvetica Neue"',
          "Helvetica",
          "Arial",
          '"Mukta"',
          '"Kalimati"',
          '"Noto Sans Devanagari"',
          "sans-serif",
        ],
        nepali: [
          '"Noto Sans Devanagari"',
          '"Mukta"',
          '"Kalimati"',
          "-apple-system",
          "sans-serif",
        ],
        'nepali-serif': [
          '"Noto Serif Devanagari"',
          '"Noto Sans Devanagari"',
          '"Mukta"',
          '"Kalimati"',
          "serif",
        ],
        mono: [
          '"SF Mono"',
          "ui-monospace",
          "Menlo",
          "Monaco",
          "Consolas",
          "monospace",
        ],
      },
      fontSize: {
        'hero-desktop': ['64px', { lineHeight: '1.08', letterSpacing: '-0.03em', fontWeight: '700' }],
        'hero-mobile': ['40px', { lineHeight: '1.12', letterSpacing: '-0.025em', fontWeight: '700' }],
        'page-title': ['40px', { lineHeight: '1.15', letterSpacing: '-0.025em', fontWeight: '700' }],
        'section-title': ['28px', { lineHeight: '1.25', letterSpacing: '-0.02em', fontWeight: '600' }],
        'reading': ['18px', { lineHeight: '1.8', letterSpacing: '-0.01em' }],
        'body-apple': ['17px', { lineHeight: '1.65', letterSpacing: '-0.01em' }],
      },
      maxWidth: {
        'reading': '820px',
      },
      boxShadow: {
        'apple-sm': '0 1px 3px rgba(23, 42, 32, 0.06)',
        'apple-card': '0 4px 20px rgba(23, 42, 32, 0.06)',
        'apple-hover': '0 12px 32px rgba(23, 42, 32, 0.1)',
        'apple-elevated': '0 20px 40px rgba(0, 0, 0, 0.12)',
        'apple-dark': '0 8px 30px rgba(0, 0, 0, 0.5)',
        // Retain legacy names with Apple shadow definitions
        soft: "0 1px 3px rgba(23, 42, 32, 0.06)",
        card: "0 4px 20px rgba(23, 42, 32, 0.06)",
        glow: "0 0 0 4px rgba(46, 125, 50, 0.15)",
        elevated: "0 20px 40px rgba(0, 0, 0, 0.12)",
      },
      borderRadius: {
        'apple-xs': '6px',
        'apple-sm': '10px',
        'apple-md': '14px',
        'apple-lg': '18px',
        'apple-xl': '24px',
        'apple-2xl': '32px',
        'apple-full': '9999px',
      },
      transitionTimingFunction: {
        'apple-ease': 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
    },
  },
  plugins: [],
};

export default config;
