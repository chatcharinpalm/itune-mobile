import { LinearGradient } from 'expo-linear-gradient';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, fonts, gradients, radius, shadow, spacing } from '@/theme';

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  container: {
    flex: 1,
    padding: spacing.lg,
  },
  hero: {
    borderRadius: radius.xl,
    padding: spacing.xl,
    marginBottom: spacing.lg,
    ...shadow.glow,
  },
  heroTitle: {
    color: 'white',
    fontSize: 24,
    fontFamily: fonts.display,
    marginBottom: spacing.xs,
  },
  heroSubtitle: {
    color: 'rgba(255,255,255,0.85)',
    fontSize: 14,
    fontFamily: fonts.label,
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.xl,
    padding: spacing.lg,
    ...shadow.card,
  },
  text: {
    color: colors.textMuted,
    fontSize: 14,
    fontFamily: fonts.body,
    lineHeight: 21,
  },
  credit: {
    marginTop: spacing.md,
    fontFamily: fonts.labelBold,
    color: colors.text,
  },
});

export default function About() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <LinearGradient colors={gradients.hero} style={styles.hero}>
          <Text style={styles.heroTitle}>iTune Mobile</Text>
          <Text style={styles.heroSubtitle}>Search songs and music videos</Text>
        </LinearGradient>
        <View style={styles.card}>
          <Text style={styles.text}>
            This app searches for songs and music videos through Apple&apos;s iTunes Search
            API. No data or user accounts are collected. All search results and audio/video
            previews are public data provided by Apple.
          </Text>
          <Text style={[styles.text, styles.credit]}>Made by Chatcharin Cheuychudech</Text>
        </View>
      </View>
    </SafeAreaView>
  );
}
