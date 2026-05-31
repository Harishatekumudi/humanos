import { SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native';

import {
  HumanOSColors,
  HumanOSGlass,
  HumanOSSpacing,
  HumanOSTypography,
} from '@/constants/humanos-theme';

export default function ReflectionsScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <View pointerEvents="none" style={styles.ambientGlowTop} />
      <View pointerEvents="none" style={styles.ambientGlowBottom} />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.kicker}>Reflections</Text>
        <Text style={styles.pageTitle}>A quiet space for your inner voice.</Text>
        <Text style={styles.pageBody}>
          Review what you have felt, noticed, and learned in a calmer rhythm.
        </Text>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Memory stream</Text>
          <Text style={styles.cardBody}>
            Your saved reflections will appear here as gentle entries you can revisit without
            pressure.
          </Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Emotional patterns</Text>
          <Text style={styles.cardBody}>
            HumanOS will surface subtle themes over time so growth feels thoughtful, not forced.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: HumanOSColors.background,
  },
  ambientGlowTop: {
    position: 'absolute',
    width: 340,
    height: 340,
    borderRadius: 170,
    backgroundColor: HumanOSColors.glowMoonlight,
    opacity: 0.2,
    top: -120,
    right: -80,
  },
  ambientGlowBottom: {
    position: 'absolute',
    width: 280,
    height: 280,
    borderRadius: 140,
    backgroundColor: HumanOSColors.glowIndigo,
    opacity: 0.14,
    bottom: 80,
    left: -80,
  },
  content: {
    paddingHorizontal: HumanOSSpacing.screenHorizontal,
    paddingTop: 40,
    paddingBottom: HumanOSSpacing.screenBottom,
  },
  pageTitle: {
    color: HumanOSColors.textPrimary,
    fontSize: HumanOSTypography.pageTitle,
    fontWeight: '700',
    letterSpacing: -1.1,
    lineHeight: 46,
    marginBottom: 18,
  },
  pageBody: {
    color: HumanOSColors.textSecondary,
    fontSize: HumanOSTypography.heroSubheading,
    lineHeight: 32,
    marginBottom: 40,
    maxWidth: '94%',
  },
  card: {
    ...HumanOSGlass.card,
    paddingVertical: HumanOSSpacing.cardPadding,
    paddingHorizontal: HumanOSSpacing.cardPaddingHorizontal,
    marginBottom: HumanOSSpacing.sectionGap,
  },
  kicker: {
    color: HumanOSColors.textMuted,
    fontSize: HumanOSTypography.kicker,
    letterSpacing: 0.4,
    marginBottom: 16,
  },
  cardTitle: {
    color: HumanOSColors.textPrimary,
    fontSize: HumanOSTypography.cardTitle,
    fontWeight: '600',
    letterSpacing: -0.45,
    lineHeight: 34,
    marginBottom: 14,
  },
  cardBody: {
    color: HumanOSColors.textSecondary,
    fontSize: HumanOSTypography.body,
    lineHeight: 28,
  },
});
