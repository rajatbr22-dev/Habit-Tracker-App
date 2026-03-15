import { StyleSheet } from 'react-native';
import { useTheme } from '../../theme';

export const useStyles = () => {
  const theme = useTheme();

  return StyleSheet.create({
    container: {
      backgroundColor: theme.colors.card,
      borderRadius: theme.radius.lg,
      padding: theme.spacing.md,
      ...theme.shadows.sm,
      marginBottom: theme.spacing.md,
    },
    header: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginBottom: theme.spacing.md,
    },
    statCard: {
      alignItems: 'center',
      flex: 1,
    },
    statValue: {
      ...theme.typography.xl,
      fontWeight: theme.fontWeights.bold,
      color: theme.colors.text,
    },
    statLabel: {
      ...theme.typography.xs,
      color: theme.colors.textMuted,
      marginTop: theme.spacing.xs,
    },
    scrollContainer: {
      paddingBottom: theme.spacing.sm,
    },
    heatmapContainer: {
      flexDirection: 'row',
    },
    yAxis: {
      justifyContent: 'space-between',
      paddingRight: theme.spacing.sm,
      paddingTop: 18, // Aligned with the top cell, offset by month labels
      height: 7 * 14, // 7 rows * (12px cell + 2px gap)
    },
    yLabel: {
      ...theme.typography.xs,
      color: theme.colors.textMuted,
    },
    gridContainer: {
      flexDirection: 'row',
    },
    column: {
      flexDirection: 'column',
      marginRight: 2,
    },
    monthOverlay: {
      height: 16,
      marginBottom: 2,
    },
    monthLabel: {
      ...theme.typography.xs,
      color: theme.colors.textMuted,
      lineHeight: 14,
    },
    cell: {
      width: 12,
      height: 12,
      borderRadius: 2,
      marginBottom: 2,
    },
  });
};
