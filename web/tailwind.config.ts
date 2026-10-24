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
        cream: {
          50: "#FCFAF6",
          100: "#F7F3EB",
          200: "#EFE8DA",
          300: "#E2D7C2",
          400: "#CFC0A3",
          500: "#B8A484",
        },
        surface: {
          reading: "#FAF9F6",
          card: "#FFFFFF",
          subtle: "#F4F0E8",
        },
        nepal: {
          teal: {
            DEFAULT: "#0D9488",
            light: "#14B8A6",
            dark: "#0F766E",
            deep: "#115E59",
            soft: "#F0FDFA",
          },
          emerald: {
            DEFAULT: "#059669",
            light: "#10B981",
            dark: "#047857",
            soft: "#ECFDF5",
          },
          coral: {
            DEFAULT: "#F43F5E",
            light: "#FB7185",
            dark: "#E11D48",
            soft: "#FFF1F2",
          },
          amber: {
            DEFAULT: "#F59E0B",
            light: "#FBBF24",
            dark: "#D97706",
            soft: "#FFFBEB",
          },
          navy: "#0F172A",
          slate: "#334155",
          muted: "#64748B",
          sand: "#FAF7F2",
        },
      },
      fontFamily: {
        sans: [
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "Roboto",
          "Inter",
          "Mukta",
          "Kalimati",
          "Preeti",
          "Noto Sans Devanagari",
          "sans-serif",
        ],
        nepali: [
          "Mukta",
          "Kalimati",
          "Preeti",
          "Noto Sans Devanagari",
          "-apple-system",
          "sans-serif",
        ],
        serif: ["Georgia", "Cambria", "Times New Roman", "serif"],
        mono: ["ui-monospace", "SFMono-Regular", "Menlo", "Monaco", "Consolas", "monospace"],
      },
      fontSize: {
        'body-base': ['17px', { lineHeight: '1.75' }],
        'body-lg': ['18px', { lineHeight: '1.8' }],
        'question': ['19px', { lineHeight: '1.6', fontWeight: '700' }],
        'answer': ['18px', { lineHeight: '1.8' }],
        'section-h2': ['26px', { lineHeight: '1.3', fontWeight: '700' }],
        'page-h1': ['36px', { lineHeight: '1.2', fontWeight: '800' }],
      },
      maxWidth: {
        'reading': '820px',
      },
      boxShadow: {
        soft: "0 2px 15px -3px rgba(0, 0, 0, 0.05), 0 4px 6px -2px rgba(0, 0, 0, 0.025)",
        card: "0 4px 20px -2px rgba(13, 148, 136, 0.06), 0 2px 6px -1px rgba(0, 0, 0, 0.04)",
        glow: "0 0 25px -5px rgba(13, 148, 136, 0.25)",
        elevated: "0 20px 25px -5px rgba(0, 0, 0, 0.06), 0 8px 10px -6px rgba(0, 0, 0, 0.04)",
      },
      borderRadius: {
        'xl': '0.875rem',
        '2xl': '1rem',
        '3xl': '1.5rem',
      },
    },
  },
  plugins: [],
};

export default config;
