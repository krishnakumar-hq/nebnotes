import type { Config } from "tailwindcss";

const color = (token: string) => "rgb(var(--" + token + "-rgb) / <alpha-value>)";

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
        canvas: color("color-background"),
        surface: { DEFAULT: color('color-card'), subtle: color('color-muted'), card: color('color-card'), dark: '#141414', 'dark-card': '#1C1C1E', 'dark-elevated': '#242426', border: color('color-border') },
        content: { primary: color('color-foreground'), secondary: color('color-muted-foreground'), tertiary: '#697A70', inverse: '#F5F5F7', 'inverse-muted': '#A1A1A6' },
        line: { subtle: color('color-border'), DEFAULT: color('color-border-strong'), dark: '#2C2C2E' },
        accent: { DEFAULT: color('color-secondary'), hover: color('color-secondary-hover'), dark: '#003E68', subtle: 'rgb(var(--color-secondary-rgb) / 0.08)', soft: 'rgb(var(--color-secondary-rgb) / 0.08)', ring: 'rgb(var(--color-secondary-rgb) / 0.25)' },
        success: { DEFAULT: color('color-success'), soft: 'rgb(var(--color-success-rgb) / 0.10)' },
        warning: { DEFAULT: color('color-warning'), soft: 'rgb(var(--color-warning-rgb) / 0.10)' },
        info: { DEFAULT: color('color-info'), soft: 'rgb(var(--color-info-rgb) / 0.08)' },
        cream: { 50: color('color-background'), 100: color('color-muted'), 200: color('color-border'), 300: '#C3D0C6', 400: '#A7B8AC', 500: '#718376' },
        nepal: {
          teal: { DEFAULT: color('color-primary'), light: '#3D8C46', dark: color('color-primary-hover'), deep: '#184D20', soft: 'rgb(var(--color-primary-rgb) / 0.08)' },
          emerald: { DEFAULT: color('color-success'), light: '#2E7D4A', dark: '#184D30', soft: 'rgb(var(--color-success-rgb) / 0.08)' },
          coral: { DEFAULT: color('color-foreground'), light: color('color-muted-foreground'), dark: '#102019', soft: color('color-muted') },
          amber: { DEFAULT: color('color-warning'), light: '#9B710D', dark: '#634500', soft: 'rgb(var(--color-warning-rgb) / 0.10)' },
          navy: color('color-foreground'), slate: color('color-muted-foreground'), muted: '#697A70', sand: color('color-muted'),
        },
      },
      fontFamily: { sans: ["var(--font-body)"], nepali: ["var(--font-nepali)"], "nepali-serif": ["var(--font-nepali-serif)"], mono: ['"SF Mono"', "ui-monospace", "Menlo", "Monaco", "Consolas", "monospace"] },
      fontSize: {
        "hero-desktop": ["64px", { lineHeight: "1.08", letterSpacing: "-0.03em", fontWeight: "700" }],
        "hero-mobile": ["40px", { lineHeight: "1.12", letterSpacing: "-0.025em", fontWeight: "700" }],
        "page-title": ["40px", { lineHeight: "1.15", letterSpacing: "-0.025em", fontWeight: "700" }],
        "section-title": ["28px", { lineHeight: "1.25", letterSpacing: "-0.02em", fontWeight: "600" }],
        reading: ["18px", { lineHeight: "1.8", letterSpacing: "-0.01em" }],
        "body-apple": ["17px", { lineHeight: "1.65", letterSpacing: "-0.01em" }],
      },
      spacing: { "neb-xs": "var(--space-xs)", "neb-sm": "var(--space-sm)", "neb-md": "var(--space-md)", "neb-lg": "var(--space-lg)", "neb-xl": "var(--space-xl)", "neb-2xl": "var(--space-2xl)", "neb-3xl": "var(--space-3xl)" },
      maxWidth: { reading: "820px", "neb-page": "var(--layout-page-max)" },
      boxShadow: { "apple-sm": "var(--shadow-sm)", "apple-card": "var(--shadow-card)", "apple-hover": "var(--shadow-hover)", "apple-elevated": "var(--shadow-elevated)", soft: "var(--shadow-sm)", card: "var(--shadow-card)", glow: "0 0 0 4px rgb(var(--color-primary-rgb) / 0.15)", elevated: "var(--shadow-elevated)" },
      borderRadius: { "apple-xs": "var(--radius-xs)", "apple-sm": "var(--radius-sm)", "apple-md": "var(--radius-md)", "apple-lg": "var(--radius-lg)", "apple-xl": "var(--radius-xl)", "apple-2xl": "var(--radius-2xl)", "apple-full": "var(--radius-pill)", card: "var(--card-radius)" },
      transitionDuration: { "neb-fast": "var(--motion-fast)", "neb-standard": "var(--motion-standard)" },
      transitionTimingFunction: { "apple-ease": "var(--motion-easing)" },
    },
  },
  plugins: [],
};

export default config;
