import { Platform } from 'react-native';

/**
 * NEB Notes Nepal — Modern Learning Studio Design System
 *
 * Brand Palette:
 * - Deep Forest Green (#1B5E20 / #2E7D32) for primary brand elements
 * - Warm White & Soft Ivory (#FAF8F4 / #FFFFFF / #F3F0E8) for calm paper-like surfaces
 * - Dark Charcoal (#1A1D1A) for high-contrast reading typography
 * - Muted Saffron / Warm Gold (#B78637) for selective editorial accents
 * - Soft Neutral Grey/Stone (#E0DBD0 / #717A73) for hairlines & supporting metadata
 *
 * Strictly zero decorative animations, zero heavy shadows, zero rainbow subject colors.
 */
export const THEME = {
  colors: {
    // Primary Brand — Deep Forest Green
    primary: '#1B5E20',
    primaryMid: '#2E7D32',
    primaryDark: '#124116',
    primarySoft: '#EAF4EC',
    primaryBorder: '#C3DBC7',

    // Selective Accent — Muted Saffron / Warm Gold
    saffron: '#B78637',
    saffronDeep: '#8A621E',
    saffronSoft: '#FBF5E8',
    saffronBorder: '#E7D5B0',

    // Surfaces — Warm White & Soft Ivory
    background: '#FAF8F4',
    canvas: '#FFFFFF',
    surfaceMuted: '#F3F0E8',
    surfaceSubtle: '#ECE8DF',
    inkSurface: '#18241B',

    // Ink / Typography
    textPrimary: '#1A1D1A',
    textSecondary: '#4A524C',
    textMuted: '#717A73',
    textInverse: '#FAF8F4',

    // Dividers & Hairlines
    border: '#E0DBD0',
    borderLight: '#ECE8DF',

    // Semantic Status (restrained)
    success: '#1F6E3D',
    successSoft: '#EAF4EC',
    successBorder: '#B9DEC1',
    warning: '#9A6012',
    warningSoft: '#FDF5E6',
    warningBorder: '#EBD3A3',
    error: '#B42318',
    errorSoft: '#FDF2F2',
    errorBorder: '#F2C6C2',

    // Compatibility aliases mapped cleanly to Studio tokens
    card: '#FFFFFF',
    accent: '#1B5E20',
    accentSoft: '#EAF4EC',
    teal: '#1B5E20',
    tealDark: '#124116',
    tealSoft: '#EAF4EC',
    emerald: '#1F6E3D',
    emeraldSoft: '#EAF4EC',
    amber: '#B78637',
    amberSoft: '#FBF5E8',
    coral: '#B42318',
    coralSoft: '#FDF2F2',
  },

  typography: {
    fonts: {
      sans: Platform.select({
        ios: 'System',
        android: 'sans-serif',
        default: 'System',
      }),
      serif: Platform.select({
        ios: 'Georgia',
        android: 'serif',
        default: 'serif',
      }),
      mono: Platform.select({
        ios: 'Menlo',
        android: 'monospace',
        default: 'monospace',
      }),
    },
    sizes: {
      eyebrow: 11,
      xs: 12,
      sm: 13.5,
      base: 15.5,
      body: 16.5,
      lg: 18,
      xl: 21,
      xxl: 25,
      hero: 29,
    },
    lineHeights: {
      tight: 1.2,
      snug: 1.35,
      normal: 1.6,
      reading: 1.75, // Generous vertical room for English + Devanagari matras
    },
    weights: {
      regular: '400' as const,
      medium: '500' as const,
      semibold: '600' as const,
      bold: '700' as const,
    },
  },

  spacing: {
    xxs: 4,
    xs: 8,
    sm: 12,
    md: 16,
    lg: 20,
    xl: 28,
    xxl: 36,
    screenMargin: 18,
  },

  borderRadius: {
    xs: 4,
    sm: 8,
    md: 12,
    lg: 16,
    pill: 999,
  },

  touchTarget: {
    minHeight: 44,
    buttonHeight: 46,
    compactHeight: 38,
  },
} as const;

export type ReadingTextSize = 'small' | 'standard' | 'large' | 'xlarge';

export const READING_FONT_SCALE: Record<ReadingTextSize, number> = {
  small: 14,
  standard: 15.5,
  large: 17.5,
  xlarge: 19.5,
};
