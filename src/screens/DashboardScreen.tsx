import React from 'react';
import { View, Text, StyleSheet, FlatList, Pressable, ActivityIndicator } from 'react-native';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useTheme } from '../theme';
import { usePlanStore } from '../store/planStore';
import { useProFeature } from '../hooks/useProFeature';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import Animated, { FadeInRight } from 'react-native-reanimated';
import { ContributionHeatmap } from '../components/ContributionHeatmap';
import { habitApi } from '../services/api/habitApi';

export const DashboardScreen = ({ navigation }: any) => {
  const theme = useTheme();
  const styles = useStyles();
  const { isProUser } = usePlanStore();
  const queryClient = useQueryClient();
  const aiTipsFeature = useProFeature('ai_tips');

  const { data: habits = [], isLoading: loadingHabits } = useQuery<any[]>({
    queryKey: ['habits'],
    queryFn: habitApi.getHabits,
  });

  const getTodayDateString = () => {
    const today = new Date();
    return today.toISOString().split('T')[0];
  };

  const today = getTodayDateString();

  const checkInMutation = useMutation({
    mutationFn: ({ habitId, date }: { habitId: string, date: string }) => habitApi.checkIn(habitId, date),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['checkins', variables.habitId] });
      queryClient.invalidateQueries({ queryKey: ['analytics', variables.habitId] });
    }
  });

  const undoCheckInMutation = useMutation({
    mutationFn: ({ habitId, date }: { habitId: string, date: string }) => habitApi.undoCheckIn(habitId, date),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['checkins', variables.habitId] });
      queryClient.invalidateQueries({ queryKey: ['analytics', variables.habitId] });
    }
  });

  const HabitCard = ({ item, index }: any) => {
    const { data: checkIns = [] } = useQuery({
      queryKey: ['checkins', item.id],
      queryFn: () => habitApi.getCheckIns(item.id),
      staleTime: 60000,
    });

    const { data: analytics } = useQuery({
      queryKey: ['analytics', item.id],
      queryFn: () => habitApi.getAnalytics(item.id),
      staleTime: 60000,
    });

    const isCheckedIn = checkIns.some(c => c.date === today);
    const streak = analytics?.streak?.current_streak || 0;

    const toggle = () => {
      if (isCheckedIn) {
        undoCheckInMutation.mutate({ habitId: item.id, date: today });
      } else {
        checkInMutation.mutate({ habitId: item.id, date: today });
      }
    };

    return (
      <Animated.View entering={FadeInRight.delay(index * 100)} style={styles.card}>
        <View style={styles.cardInfo}>
          <View style={[styles.colorIndicator, { backgroundColor: item.color }]} />
          <View>
            <Text style={styles.habitTitle}>{item.title}</Text>
            <View style={styles.streakBadge}>
              <Icon name="fire" size={16} color={theme.colors.warning} />
              <Text style={styles.streakText}>{streak} Day Streak</Text>
            </View>
          </View>
        </View>

        <Pressable
          style={[styles.checkInBtn, isCheckedIn && styles.checkInBtnActive]}
          onPress={toggle}
          disabled={checkInMutation.isPending || undoCheckInMutation.isPending}
        >
          {checkInMutation.isPending && checkInMutation.variables?.habitId === item.id ? (
            <ActivityIndicator size="small" color={theme.colors.white} />
          ) : (
            <Icon name={isCheckedIn ? "check" : "check"} size={20} color={isCheckedIn ? theme.colors.white : item.color} />
          )}
        </Pressable>
      </Animated.View>
    );
  };

  if (loadingHabits) {
    return <ActivityIndicator style={{ flex: 1, padding: 20 }} size="large" />;
  }

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.greeting}>Good Morning!</Text>
        <Pressable onPress={() => navigation.navigate('Pricing')} style={styles.planBadge}>
          <Icon name={isProUser ? "star-circle" : "arrow-up-circle"} size={16} color={theme.colors.primary} />
          <Text style={styles.planBadgeText}>{isProUser ? 'PRO' : 'Upgrade'}</Text>
        </Pressable>
      </View>

      {/* AI Tip Widget */}
      {aiTipsFeature.allowed ? (
        <View style={styles.aiWidget}>
          <Icon name="robot-outline" size={24} color={theme.colors.primary} />
          <Text style={styles.aiWidgetText}>Tip: Drinking water immediately after waking up sets a strong anchor for your other morning habits.</Text>
        </View>
      ) : (
        <Pressable style={styles.aiWidgetLocked} onPress={() => navigation.navigate('Pricing')}>
          <Icon name="lock" size={20} color={theme.colors.textMuted} />
          <Text style={styles.aiWidgetTextLocked}>{aiTipsFeature.nudge}</Text>
        </Pressable>
      )}

      {/* Habits List */}
      <FlatList
        data={habits}
        keyExtractor={item => item.id}
        renderItem={({ item, index }) => <HabitCard item={item} index={index} />}
        contentContainerStyle={styles.listContent}
        ListFooterComponent={
          habits.length > 0 ? (
            <View style={styles.heatmapWrapper}>
              <Text style={styles.sectionTitle}>Activity Overview</Text>
              <ContributionHeatmap habitId={habits[0].id} habitColor={habits[0].color} />
            </View>
          ) : null
        }
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Text style={styles.emptyTitle}>No habits yet</Text>
            <Text style={styles.emptySubtitle}>Create your first habit to get started building a better routine.</Text>
          </View>
        }
      />
    </View>
  );
};

const useStyles = () => {
  const theme = useTheme();

  return StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.colors.background,
    },
    header: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingHorizontal: theme.spacing.lg,
      paddingTop: theme.spacing['2xl'],
      paddingBottom: theme.spacing.md,
    },
    greeting: {
      ...theme.typography['2xl'],
      fontWeight: theme.fontWeights.bold,
      color: theme.colors.text,
    },
    planBadge: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: theme.colors.primary + '1A', // 10% opacity
      paddingHorizontal: theme.spacing.sm,
      paddingVertical: 4,
      borderRadius: theme.radius.full,
    },
    planBadgeText: {
      ...theme.typography.xs,
      fontWeight: theme.fontWeights.bold,
      color: theme.colors.primary,
      marginLeft: 4,
    },
    aiWidget: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: theme.colors.card,
      marginHorizontal: theme.spacing.lg,
      padding: theme.spacing.md,
      borderRadius: theme.radius.lg,
      ...theme.shadows.sm,
      marginBottom: theme.spacing.lg,
    },
    aiWidgetText: {
      ...theme.typography.sm,
      color: theme.colors.text,
      flex: 1,
      marginLeft: theme.spacing.sm,
    },
    aiWidgetLocked: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: theme.colors.border,
      marginHorizontal: theme.spacing.lg,
      padding: theme.spacing.md,
      borderRadius: theme.radius.lg,
      marginBottom: theme.spacing.lg,
    },
    aiWidgetTextLocked: {
      ...theme.typography.sm,
      color: theme.colors.textMuted,
      flex: 1,
      marginLeft: theme.spacing.sm,
    },
    listContent: {
      paddingHorizontal: theme.spacing.lg,
      paddingBottom: theme.spacing['2xl'],
    },
    card: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      backgroundColor: theme.colors.card,
      padding: theme.spacing.md,
      borderRadius: theme.radius.lg,
      ...theme.shadows.sm,
      marginBottom: theme.spacing.sm,
    },
    cardInfo: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    colorIndicator: {
      width: 12,
      height: 40,
      borderRadius: theme.radius.sm,
      marginRight: theme.spacing.md,
    },
    habitTitle: {
      ...theme.typography.lg,
      fontWeight: theme.fontWeights.semibold,
      color: theme.colors.text,
    },
    streakBadge: {
      flexDirection: 'row',
      alignItems: 'center',
      marginTop: 2,
    },
    streakText: {
      ...theme.typography.xs,
      color: theme.colors.textMuted,
      marginLeft: 2,
    },
    checkInBtn: {
      width: 44,
      height: 44,
      borderRadius: 22,
      borderWidth: 2,
      borderColor: theme.colors.border,
      alignItems: 'center',
      justifyContent: 'center',
    },
    checkInBtnActive: {
      backgroundColor: theme.colors.success,
      borderColor: theme.colors.success,
    },
    heatmapWrapper: {
      marginTop: theme.spacing.xl,
    },
    sectionTitle: {
      ...theme.typography.lg,
      fontWeight: theme.fontWeights.bold,
      color: theme.colors.text,
      marginBottom: theme.spacing.md,
    },
    emptyState: {
      alignItems: 'center',
      justifyContent: 'center',
      paddingVertical: theme.spacing['3xl'],
    },
    emptyTitle: {
      ...theme.typography.xl,
      fontWeight: theme.fontWeights.bold,
      color: theme.colors.text,
      marginBottom: theme.spacing.sm,
    },
    emptySubtitle: {
      ...theme.typography.md,
      color: theme.colors.textMuted,
      textAlign: 'center',
    },
  });
};
