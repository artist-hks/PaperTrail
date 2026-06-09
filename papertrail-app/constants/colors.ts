/**
 * PaperTrail AI — Design System Color Palette
 * 
 * Apple-grade minimalism. Every color intentional.
 * Based on an 8pt grid system with generous whitespace.
 */

export const Colors = {
  // Core backgrounds
  background: '#FFFFFF',
  backgroundSecondary: '#F5F5F7',
  backgroundTertiary: '#E8E8ED',

  // Text hierarchy
  textPrimary: '#1A1A1A',
  textSecondary: '#86868B',
  textTertiary: '#AEAEB2',
  textInverse: '#FFFFFF',

  // Brand accent — Deep Ink Blue
  accent: '#0A2540',
  accentLight: '#1A3A5C',
  accentMuted: 'rgba(10, 37, 64, 0.08)',
  accentSoft: 'rgba(10, 37, 64, 0.04)',

  // Interactive states
  accentBlue: '#0A84FF',
  accentPurple: '#5E5CE6',

  // Status colors
  success: '#22C55E',
  successLight: 'rgba(34, 197, 94, 0.1)',
  warning: '#F59E0B',
  warningLight: 'rgba(245, 158, 11, 0.1)',
  warningBg: 'rgba(245, 158, 11, 0.06)',
  error: '#EF4444',
  errorLight: 'rgba(239, 68, 68, 0.1)',

  // Borders & Dividers
  border: 'rgba(0, 0, 0, 0.06)',
  borderLight: 'rgba(0, 0, 0, 0.04)',
  hairline: 'rgba(0, 0, 0, 0.08)',

  // Shadows
  shadowLight: 'rgba(0, 0, 0, 0.04)',
  shadowMedium: 'rgba(0, 0, 0, 0.06)',
  shadowHeavy: 'rgba(0, 0, 0, 0.1)',

  // Overlays
  overlay: 'rgba(0, 0, 0, 0.4)',
  overlayLight: 'rgba(0, 0, 0, 0.2)',

  // Card surfaces
  cardBackground: '#FFFFFF',
  cardBackgroundElevated: '#FFFFFF',

  // Specific UI elements
  tabBarBackground: 'rgba(255, 255, 255, 0.92)',
  tabBarBorder: 'rgba(0, 0, 0, 0.06)',
  inputBackground: '#F5F5F7',
  inputBorder: '#E8E8ED',
  inputFocusBorder: '#0A2540',

  // Badge colors
  badgeProcessed: '#22C55E',
  badgePending: '#F59E0B',
  badgeFlagged: '#EF4444',

  // Shimmer
  shimmerBase: '#F5F5F7',
  shimmerHighlight: '#FFFFFF',
} as const;

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
  xxxl: 64,
} as const;

export const Radius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  pill: 50,
  circle: 9999,
} as const;

export const Shadows = {
  small: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 1,
  },
  medium: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 12,
    elevation: 3,
  },
  large: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 20,
    elevation: 5,
  },
} as const;

export const Typography = {
  largeTitle: {
    fontSize: 34,
    fontWeight: '700' as const,
    letterSpacing: -0.5,
    lineHeight: 41,
  },
  title1: {
    fontSize: 28,
    fontWeight: '700' as const,
    letterSpacing: -0.3,
    lineHeight: 34,
  },
  title2: {
    fontSize: 22,
    fontWeight: '700' as const,
    letterSpacing: -0.2,
    lineHeight: 28,
  },
  title3: {
    fontSize: 20,
    fontWeight: '600' as const,
    lineHeight: 25,
  },
  headline: {
    fontSize: 17,
    fontWeight: '600' as const,
    lineHeight: 22,
  },
  body: {
    fontSize: 17,
    fontWeight: '400' as const,
    lineHeight: 22,
  },
  callout: {
    fontSize: 16,
    fontWeight: '400' as const,
    lineHeight: 21,
  },
  subheadline: {
    fontSize: 15,
    fontWeight: '400' as const,
    lineHeight: 20,
  },
  footnote: {
    fontSize: 13,
    fontWeight: '400' as const,
    lineHeight: 18,
  },
  caption1: {
    fontSize: 12,
    fontWeight: '400' as const,
    lineHeight: 16,
  },
  caption2: {
    fontSize: 11,
    fontWeight: '400' as const,
    lineHeight: 13,
  },
  overline: {
    fontSize: 11,
    fontWeight: '600' as const,
    letterSpacing: 1.5,
    lineHeight: 13,
    textTransform: 'uppercase' as const,
  },
} as const;
