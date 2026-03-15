import { useColorScheme, Appearance } from 'react-native';
import { useMemo, useEffect, useState } from 'react';
import { lightColors, darkColors, ThemeColors } from './colors';
import { typography, fontWeights } from './typography';
import { spacing, radius } from './spacing';
import { shadows } from './shadows';

export const useTheme = () => {
  const systemColorScheme = useColorScheme();
  const [colorScheme, setColorScheme] = useState(systemColorScheme);

  useEffect(() => {
    const subscription = Appearance.addChangeListener(({ colorScheme: newScheme }) => {
      setColorScheme(newScheme);
    });
    return () => subscription.remove();
  }, []);

  const isDark = colorScheme === 'dark';

  const theme = useMemo(
    () => ({
      colors: isDark ? darkColors : lightColors,
      isDark,
      typography,
      fontWeights,
      spacing,
      radius,
      shadows,
    }),
    [isDark]
  );

  return theme;
};

export type Theme = ReturnType<typeof useTheme>;
