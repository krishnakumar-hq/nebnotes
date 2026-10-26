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
        canvas: "#FFFFFF",
        surface: {
          DEFAULT: "#FFFFFF",
          subtle: "#F5F5F7",
          card: "#FFFFFF",
          dark: "#141414",
          "dark-card": "#1C1C1E",
          "dark-elevated": "#242426",
          border: "#D2D2D7",
        },
        content: {
          primary: "#1D1D1F",
          secondary: "#6E6E73",
          tertiary: "#86868B",
          inverse: "#F5F5F7",
          "inverse-muted": "#A1A1A6",
        },
        line: {
          subtle: "#E5E5EA",
          DEFAULT: "#D2D2D7",
          dark: "#2C2C2E",
        },
        accent: {
          DEFAULT: "#0071E3",
          hover: "#0077ED",
          dark: "#0062C4",
          subtle: "#F0F6FE",
          soft: "rgba(0, 113, 227, 0.08)",
          ring: "rgba(0, 113, 227, 0.25)",
        },
        // Legacy color aliases mapped to the Apple design system for unified consistency
        cream: {
          50: "#FFFFFF",
          100: "#F5F5F7",
          200: "#E5E5EA",
          300: "#D2D2D7",
          400: "#C7C7CC",
          500: "#8E8E93",
        },
        nepal: {
          teal: {
            DEFAULT: "#0071E3",
            light: "#0077ED",
            dark: "#0062C4",
            deep: "#004B99",
            soft: "#F0F6FE",
          },
          emerald: {
            DEFAULT: "#0071E3",
            light: "#0077ED",
            dark: "#0062C4",
            soft: "#F0F6FE",
          },
          coral: {
            DEFAULT: "#1D1D1F",
            light: "#6E6E73",
            dark: "#1D1D1F",
            soft: "#F5F5F7",
          },
          amber: {
            DEFAULT: "#1D1D1F",
            light: "#6E6E73",
            dark: "#1D1D1F",
            soft: "#F5F5F7",
          },
          navy: "#1D1D1F",
          slate: "#6E6E73",
          muted: "#86868B",
          sand: "#F5F5F7",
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
          'var(--font-noto-sans-devanagari)',
          '"Noto Sans Devanagari"',
          '"Mukta"',
          '"Kalimati"',
          "-apple-system",
          "sans-serif",
        ],
        'nepali-serif': [
          'var(--font-noto-serif-devanagari)',
          '"Noto Serif Devanagari"',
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
        'apple-sm': '0 1px 2px rgba(0, 0, 0, 0.04)',
        'apple-card': '0 4px 20px rgba(0, 0, 0, 0.04)',
        'apple-hover': '0 12px 32px rgba(0, 0, 0, 0.08)',
        'apple-elevated': '0 20px 40px rgba(0, 0, 0, 0.12)',
        'apple-dark': '0 8px 30px rgba(0, 0, 0, 0.5)',
        // Retain legacy names with Apple shadow definitions
        soft: "0 1px 2px rgba(0, 0, 0, 0.04)",
        card: "0 4px 20px rgba(0, 0, 0, 0.04)",
        glow: "0 0 0 4px rgba(0, 113, 227, 0.15)",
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
