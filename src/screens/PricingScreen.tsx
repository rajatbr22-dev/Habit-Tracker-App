import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable, Linking, ActivityIndicator } from 'react-native';
import { useTheme } from '../theme';
import { usePlanStore } from '../store/planStore';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import Animated, { FadeInUp } from 'react-native-reanimated';

export const PricingScreen = () => {
  const theme = useTheme();
  const styles = useStyles();
  const { plan: currentPlan, checkout, restore, isLoading } = usePlanStore();
  const [loadingPlanId, setLoadingPlanId] = useState<string | null>(null);

  const handleCheckout = async (planId: string) => {
    try {
      setLoadingPlanId(planId);
      const url = await checkout(planId);
      if (url) {
        await Linking.openURL(url);
      }
    } catch (error) {
      console.error('Checkout failed', error);
    } finally {
      setLoadingPlanId(null);
    }
  };

  const PlanCard = ({ id, title, price, subtitle, features, isPopular, isCurrent }: any) => {
    const isPro = id.includes('pro');
    const isActive = isCurrent;

    return (
      <Animated.View entering={FadeInUp.delay(id === 'free' ? 100 : id === 'pro_monthly' ? 200 : 300)} style={[styles.card, isActive && styles.cardActive]}>
        {isPopular && (
          <View style={styles.badge}>
            <Text style={styles.badgeText}>Most popular</Text>
          </View>
        )}
        <Text style={styles.planTitle}>{title}</Text>
        <Text style={styles.planPrice}>{price}</Text>
        <Text style={styles.planSubtitle}>{subtitle}</Text>

        <View style={styles.features}>
          {features.map((f: any, i: number) => (
            <View key={i} style={styles.featureRow}>
              <Icon 
                name={f.locked ? 'lock' : 'check-circle'} 
                size={20} 
                color={f.locked ? theme.colors.textMuted : theme.colors.success} 
              />
              <Text style={[styles.featureText, f.locked && styles.featureTextLocked]}>{f.text}</Text>
            </View>
          ))}
        </View>

        <Pressable 
          style={[styles.cta, isActive && styles.ctaActive]} 
          onPress={() => !isActive && isPro && handleCheckout(id)}
          disabled={isActive || loadingPlanId === id}
        >
          {loadingPlanId === id ? (
            <ActivityIndicator color={theme.colors.white} />
          ) : (
            <Text style={[styles.ctaText, isActive && styles.ctaTextActive]}>
              {isActive ? 'Current Plan' : 'Upgrade'}
            </Text>
          )}
        </Pressable>
      </Animated.View>
    );
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.header}>Unlock your potential</Text>
      <Text style={styles.subtext}>Choose the plan that fits your ambition.</Text>

      <PlanCard 
        id="free"
        title="Free"
        price="$0"
        subtitle="Forever"
        isCurrent={currentPlan === 'free'}
        features={[
          { text: 'Up to 3 habits', locked: false },
          { text: '30-day history', locked: false },
          { text: 'Unlimited habits', locked: true },
          { text: 'Personal AI Coach', locked: true },
          { text: 'Advanced Analytics', locked: true },
        ]}
      />

      <PlanCard 
        id="pro_monthly"
        title="Pro Monthly"
        price="$4.99"
        subtitle="per month"
        isCurrent={currentPlan === 'pro'}
        features={[
          { text: 'Unlimited habits', locked: false },
          { text: 'Complete history', locked: false },
          { text: 'Personal AI Coach', locked: false },
          { text: 'Advanced Analytics', locked: false },
          { text: 'Cloud Sync', locked: false },
        ]}
      />

      <PlanCard 
        id="pro_annual"
        title="Pro Annual"
        price="$39.99"
        subtitle="per year (Save 33%)"
        isPopular={true}
        isCurrent={currentPlan === 'pro'}
        features={[
          { text: 'All Pro features', locked: false },
          { text: 'Save 33% annually', locked: false },
          { text: 'Priority support', locked: false },
        ]}
      />

      <Pressable onPress={() => restore()} style={styles.restoreBtn} disabled={isLoading}>
        {isLoading ? (
          <ActivityIndicator color={theme.colors.textMuted} />
        ) : (
          <Text style={styles.restoreText}>Restore Purchase</Text>
        )}
      </Pressable>
    </ScrollView>
  );
};

const useStyles = () => {
  const theme = useTheme();

  return StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.colors.background,
    },
    content: {
      padding: theme.spacing.lg,
      alignItems: 'center',
    },
    header: {
      ...theme.typography['3xl'],
      fontWeight: theme.fontWeights.bold,
      color: theme.colors.text,
      marginBottom: theme.spacing.sm,
      textAlign: 'center',
    },
    subtext: {
      ...theme.typography.md,
      color: theme.colors.textMuted,
      marginBottom: theme.spacing.xl,
      textAlign: 'center',
    },
    card: {
      backgroundColor: theme.colors.card,
      borderRadius: theme.radius.lg,
      padding: theme.spacing.lg,
      width: '100%',
      maxWidth: 400,
      marginBottom: theme.spacing.lg,
      position: 'relative',
      borderWidth: 2,
      borderColor: 'transparent',
      ...theme.shadows.sm,
    },
    cardActive: {
      borderColor: theme.colors.primary,
    },
    badge: {
      position: 'absolute',
      top: -12,
      right: theme.spacing.lg,
      backgroundColor: theme.colors.primary,
      paddingHorizontal: theme.spacing.sm,
      paddingVertical: 4,
      borderRadius: theme.radius.full,
    },
    badgeText: {
      ...theme.typography.xs,
      color: theme.colors.white,
      fontWeight: theme.fontWeights.bold,
      textTransform: 'uppercase',
    },
    planTitle: {
      ...theme.typography.xl,
      fontWeight: theme.fontWeights.semibold,
      color: theme.colors.text,
    },
    planPrice: {
      ...theme.typography['3xl'],
      fontWeight: theme.fontWeights.bold,
      color: theme.colors.text,
      marginVertical: theme.spacing.xs,
    },
    planSubtitle: {
      ...theme.typography.sm,
      color: theme.colors.textMuted,
      marginBottom: theme.spacing.md,
    },
    features: {
      marginBottom: theme.spacing.lg,
    },
    featureRow: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: theme.spacing.sm,
    },
    featureText: {
      ...theme.typography.md,
      color: theme.colors.text,
      marginLeft: theme.spacing.sm,
    },
    featureTextLocked: {
      color: theme.colors.textMuted,
    },
    cta: {
      backgroundColor: theme.colors.primary,
      padding: theme.spacing.md,
      borderRadius: theme.radius.md,
      alignItems: 'center',
    },
    ctaActive: {
      backgroundColor: theme.colors.background,
    },
    ctaText: {
      ...theme.typography.md,
      color: theme.colors.white,
      fontWeight: theme.fontWeights.bold,
    },
    ctaTextActive: {
      color: theme.colors.primary,
    },
    restoreBtn: {
      padding: theme.spacing.md,
      marginTop: theme.spacing.lg,
    },
    restoreText: {
      ...theme.typography.sm,
      color: theme.colors.textMuted,
      textDecorationLine: 'underline',
    },
  });
};
