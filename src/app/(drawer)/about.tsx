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
});

export default function About() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <LinearGradient colors={gradients.hero} style={styles.hero}>
          <Text style={styles.heroTitle}>iTune Mobile</Text>
          <Text style={styles.heroSubtitle}>ค้นหาเพลงและมิวสิควิดีโอ</Text>
        </LinearGradient>
        <View style={styles.card}>
          <Text style={styles.text}>
            แอปนี้ค้นหาข้อมูลเพลงและมิวสิควิดีโอผ่าน iTunes Search API ของ Apple
            โดยไม่มีการเก็บข้อมูลหรือบัญชีผู้ใช้ใด ๆ ผลการค้นหาและตัวอย่างเสียง/วิดีโอทั้งหมด
            เป็นข้อมูลสาธารณะที่ให้บริการโดย Apple
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
}
