import React, { useMemo } from 'react';
import { View, Text, ScrollView, Pressable, Alert, ActivityIndicator } from 'react-native';
import Animated, { FadeIn } from 'react-native-reanimated';
import { differenceInCalendarDays, startOfYear, endOfYear, addDays, getMonth, format, getDay } from 'date-fns';
import { useQuery } from '@tanstack/react-query';
import { useStyles } from './styles';
import { habitApi } from '../../services/api/habitApi';

interface Props {
  habitId: string;
  habitColor: string;
  year?: number;
}

export const ContributionHeatmap: React.FC<Props> = ({ habitId, habitColor, year = new Date().getFullYear() }) => {
  const styles = useStyles();

  const { data: checkIns = [], isLoading: checkInsLoading } = useQuery({
    queryKey: ['checkins', habitId],
    queryFn: () => habitApi.getCheckIns(habitId),
  });

  const { data: analytics, isLoading: analyticsLoading } = useQuery({
    queryKey: ['analytics', habitId],
    queryFn: () => habitApi.getAnalytics(habitId),
  });

  const { data: habits = [] } = useQuery({
    queryKey: ['habits'],
    queryFn: habitApi.getHabits,
  });

  const habit = habits.find(h => h.id === habitId);
  const goalFrequency = habit?.goal_frequency || 1;

  // Calculate year grid
  const grid = useMemo(() => {
    const startDate = startOfYear(new Date(year, 0, 1));
    const endDate = endOfYear(new Date(year, 11, 31));
    
    // adjust to standard 53 weeks starting from Sunday
    const startDayOffset = getDay(startDate);
    const gridStartDate = addDays(startDate, -startDayOffset);
    
    const daysInGrid = differenceInCalendarDays(endDate, gridStartDate) + 1;
    const columns = Math.ceil(daysInGrid / 7);
    
    const columnsArray = Array.from({ length: columns }).map((_, colIndex) => {
      return Array.from({ length: 7 }).map((_, rowIndex) => {
        const date = addDays(gridStartDate, colIndex * 7 + rowIndex);
        const dateString = format(date, 'yyyy-MM-dd');
        
        // Count checkins for this date
        const count = checkIns.filter(c => c.date === dateString).length;
        
        let intensity = 0;
        if (count > 0) {
          const ratio = count / goalFrequency;
          if (ratio >= 1) intensity = 4;
          else if (ratio >= 0.6) intensity = 3;
          else if (ratio >= 0.3) intensity = 2;
          else intensity = 1;
        }

        return {
          date,
          dateString,
          count,
          intensity,
          inYear: date.getFullYear() === year,
          isFirstWeekOfMonth: date.getDate() <= 7 && rowIndex === 0, // Approximate label marker
          month: getMonth(date)
        };
      });
    });

    return columnsArray;
  }, [year, checkIns, goalFrequency]);

  const hexToRgba = (hex: string, alpha: number) => {
    const r = parseInt(hex.slice(1, 3), 16) || 108;
    const g = parseInt(hex.slice(3, 5), 16) || 99;
    const b = parseInt(hex.slice(5, 7), 16) || 255;
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  };

  const getCellColor = (intensity: number) => {
    if (intensity === 0) return 'transparent';
    const opacities = [0, 0.1, 0.3, 0.6, 1];
    return hexToRgba(habitColor, opacities[intensity] || 1);
  };

  if (checkInsLoading || analyticsLoading) {
    return <ActivityIndicator style={{ padding: 20 }} />;
  }

  const streak = analytics?.streak;

  return (
    <View style={styles.container}>
      {/* Header Stats */}
      <View style={styles.header}>
        <View style={styles.statCard}>
          <Text style={styles.statValue}>{streak?.current_streak || 0}</Text>
          <Text style={styles.statLabel}>Current</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statValue}>{streak?.longest_streak || 0}</Text>
          <Text style={styles.statLabel}>Best</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statValue}>{analytics?.totalCheckIns || checkIns.length}</Text>
          <Text style={styles.statLabel}>Total</Text>
        </View>
      </View>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.scrollContainer}>
        <View style={styles.heatmapContainer}>
          {/* Y Axis Labels */}
          <View style={styles.yAxis}>
            <Text style={styles.yLabel}>Mon</Text>
            <Text style={styles.yLabel}>Wed</Text>
            <Text style={styles.yLabel}>Fri</Text>
          </View>

          {/* Grid */}
          <View style={styles.gridContainer}>
            {grid.map((col, colIndex) => {
              const showMonthLabel = col.some(c => c.isFirstWeekOfMonth);
              const monthText = showMonthLabel ? format(col.find(c => c.isFirstWeekOfMonth)!.date, 'MMM') : '';

              return (
                <Animated.View 
                  key={colIndex} 
                  style={styles.column}
                  entering={FadeIn.delay(colIndex * 15).duration(300)}
                >
                  <View style={styles.monthOverlay}>
                    {showMonthLabel ? <Text style={styles.monthLabel} numberOfLines={1}>{monthText}</Text> : null}
                  </View>
                  {col.map((cell, rowIndex) => (
                    <Pressable
                      key={cell.dateString}
                      onLongPress={() => {
                        Alert.alert(
                          format(cell.date, 'MMMM d, yyyy'),
                          cell.count > 0 ? `${cell.count} check-ins` : 'No check-in'
                        );
                      }}
                      accessible={true}
                      accessibilityLabel={`${format(cell.date, 'MMMM d')}: ${cell.count} check-ins`}
                      accessibilityRole="button"
                    >
                      <View 
                        style={[
                          styles.cell, 
                          { 
                            backgroundColor: getCellColor(cell.intensity),
                            borderWidth: cell.intensity === 0 ? 1 : 0,
                            borderColor: hexToRgba(habitColor, 0.2),
                            opacity: cell.inYear ? 1 : 0.2
                          }
                        ]} 
                      />
                    </Pressable>
                  ))}
                </Animated.View>
              );
            })}
          </View>
        </View>
      </ScrollView>
    </View>
  );
};
