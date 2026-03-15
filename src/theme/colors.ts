export const palette = {
  primary: '#6C63FF', // 6C63FF accent
  primaryLight: '#8B83FF',
  primaryDark: '#5048E5',
  success: '#34D399',
  error: '#EF4444',
  warning: '#FBBF24',
  info: '#3B82F6',
  white: '#FFFFFF',
  black: '#000000',
  gray50: '#F9FAFB',
  gray100: '#F3F4F6',
  gray200: '#E5E7EB',
  gray300: '#D1D5DB',
  gray400: '#9CA3AF',
  gray500: '#6B7280',
  gray600: '#4B5563',
  gray700: '#374151',
  gray800: '#1F2937',
  gray900: '#111827',
};

export const lightColors = {
  background: palette.gray50,
  card: palette.white,
  text: palette.gray900,
  textMuted: palette.gray500,
  border: palette.gray200,
  primary: palette.primary,
  success: palette.success,
  error: palette.error,
  warning: palette.warning,
  white: palette.white,
};

export const darkColors = {
  background: palette.gray900,
  card: palette.gray800,
  text: palette.gray50,
  textMuted: palette.gray400,
  border: palette.gray700,
  primary: palette.primaryLight,
  success: palette.success,
  error: palette.error,
  warning: palette.warning,
  white: palette.white,
};

export type ThemeColors = typeof lightColors;
