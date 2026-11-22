// NEB Notes Nepal — Mobile Theme
// Synchronized with the website's Apple-inspired design system (tailwind.config.ts)
export const THEME = {
  colors: {
    // Surfaces
    background: '#F5F5F7',    // surface.subtle
    canvas: '#FFFFFF',        // canvas / surface.card
    card: '#FFFFFF',
    cardDark: '#1C1C1E',
    elevated: '#242426',

    // Text
    textPrimary: '#1D1D1F',   // content.primary
    textSecondary: '#6E6E73', // content.secondary
    textMuted: '#86868B',     // content.tertiary

    // Borders / lines
    border: '#D2D2D7',        // line.DEFAULT
    borderLight: '#E5E5EA',   // line.subtle

    // Accent — Apple Blue (replaces old teal)
    accent: '#0071E3',
    accentHover: '#0077ED',
    accentDark: '#0062C4',
    accentSoft: '#F0F6FE',
    accentRing: 'rgba(0,113,227,0.25)',

    // Legacy aliases (screens still reference these)
    teal: '#0071E3',
    tealLight: '#0077ED',
    tealSoft: '#F0F6FE',
    tealDark: '#0062C4',
    emerald: '#059669',
    emeraldSoft: '#ECFDF5',
    coral: '#F43F5E',
    coralSoft: '#FFF1F2',
    amber: '#F59E0B',
    amberSoft: '#FFFBEB',

    // Stream badges
    scienceBadge: '#0071E3',
    managementBadge: '#F59E0B',
    generalBadge: '#6E6E73',
  },
  typography: {
    fontFamily: 'System', // fallback; loaded fonts via expo-font override
    sizes: {
      xs: 11,
      sm: 13,
      base: 15,
      body: 17,    // body-apple
      lg: 18,
      xl: 22,
      xxl: 28,
      xxxl: 34,
      hero: 40,
    },
    lineHeights: {
      tight: 1.12,
      snug: 1.25,
      normal: 1.65,
      reading: 1.8,
    },
    letterSpacing: {
      tight: -0.8,
      normal: -0.4,
      wide: 0,
    },
    weights: {
      regular: '400' as const,
      medium: '500' as const,
      semibold: '600' as const,
      bold: '700' as const,
      heavy: '800' as const,
    },
  },
  spacing: {
    xs: 4,
    sm: 8,
    md: 14,
    lg: 20,
    xl: 28,
    xxl: 40,
  },
  borderRadius: {
    xs: 6,
    sm: 10,
    md: 14,
    lg: 18,
    xl: 24,
    xxl: 32,
    full: 9999,
  },
  shadows: {
    card: {
      shadowColor: '#000',
      shadowOpacity: 0.04,
      shadowRadius: 12,
      shadowOffset: { width: 0, height: 4 },
      elevation: 2,
    },
    hover: {
      shadowColor: '#000',
      shadowOpacity: 0.08,
      shadowRadius: 20,
      shadowOffset: { width: 0, height: 8 },
      elevation: 4,
    },
    elevated: {
      shadowColor: '#000',
      shadowOpacity: 0.12,
      shadowRadius: 28,
      shadowOffset: { width: 0, height: 12 },
      elevation: 6,
    },
  },
} as const;
