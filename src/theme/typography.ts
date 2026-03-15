import { Platform } from 'react-native';

const fontFamily = Platform.OS === 'ios' ? 'System' : 'sans-serif'; // SF Pro on iOS, Roboto on Android, or Inter if added as assets.

export const typography = {
  xs: {
    fontSize: 12,
    lineHeight: 16,
    fontFamily,
  },
  sm: {
    fontSize: 14,
    lineHeight: 20,
    fontFamily,
  },
  md: {
    fontSize: 16,
    lineHeight: 24,
    fontFamily,
  },
  lg: {
    fontSize: 18,
    lineHeight: 28,
    fontFamily,
  },
  xl: {
    fontSize: 20,
    lineHeight: 28,
    fontFamily,
  },
  '2xl': {
    fontSize: 24,
    lineHeight: 32,
    fontFamily,
  },
  '3xl': {
    fontSize: 30,
    lineHeight: 36,
    fontFamily,
  },
};

export const fontWeights = {
  regular: '400' as const,
  medium: '500' as const,
  semibold: '600' as const,
  bold: '700' as const,
};
