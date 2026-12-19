import type { ReactNode } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Defs, Pattern, Rect } from 'react-native-svg';

import { colors, fonts, spacing } from '@/theme';

type WallScreenProps = {
  title: string;
  subtitle?: string;
  children?: ReactNode;
};

// הקיר הסגול עם הפסים: הרקע המשותף לכל מסכי "הדירה שלנו"
export function WallScreen({ title, subtitle, children }: WallScreenProps) {
  // מרווח מלמעלה כדי לא להיכנס מתחת לשעון ולסוללה
  const insets = useSafeAreaInsets();

  return (
    <View style={styles.wall}>
      {/* טפט הפסים, מצויר מאחורי כל התוכן */}
      <Svg width="100%" height="100%" style={StyleSheet.absoluteFill} pointerEvents="none">
        <Defs>
          <Pattern id="stripes" width={40} height={40} patternUnits="userSpaceOnUse">
            <Rect x={0} y={0} width={20} height={40} fill={colors.wallStripe} />
          </Pattern>
        </Defs>
        <Rect width="100%" height="100%" fill="url(#stripes)" />
      </Svg>

      {/* הכותרת של המסך */}
      <View style={[styles.header, { paddingTop: insets.top + spacing.xxl }]}>
        <Text style={styles.title}>{title}</Text>
        {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
      </View>

      {/* התוכן של כל מסך */}
      <View style={styles.content}>{children}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  wall: {
    flex: 1,
    backgroundColor: colors.wall,
  },
  header: {
    paddingHorizontal: spacing.xl,
    gap: spacing.xs,
  },
  title: {
    fontFamily: fonts.heading,
    fontSize: 36,
    lineHeight: 44,
    color: colors.cream,
  },
  subtitle: {
    fontFamily: fonts.body,
    fontSize: 15,
    color: colors.gold,
  },
  content: {
    flex: 1,
    padding: spacing.xl,
  },
});
