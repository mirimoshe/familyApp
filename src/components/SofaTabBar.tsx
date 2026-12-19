import type { BottomTabBarProps } from 'expo-router/js-tabs';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Svg, { Circle, Path, Rect } from 'react-native-svg';

import { colors, fonts, radius, spacing } from '@/theme';

// הספה הכתומה: התפריט התחתון של האפליקציה, כמו בעיצוב "הדירה שלנו"
export function SofaTabBar({ state, descriptors, navigateToTab, insets }: BottomTabBarProps) {
  return (
    <View style={[styles.sofa, { paddingBottom: insets.bottom + spacing.sm }]}>
      {/* משענת הגב עם הכפתורים של הריפוד */}
      <SofaBackrest />

      {/* המושב: משענת יד, חמשת הכריות (הטאבים), משענת יד */}
      <View style={styles.seatRow}>
        <View style={styles.arm} />
        <View style={styles.seat} accessibilityRole="tablist">
          {state.routes.map((route, index) => {
            // שלב 1: מוצאים את השם ואת המצב של כל טאב
            const isFocused = state.index === index;
            const label = descriptors[route.key].options.title ?? route.name;

            // שלב 2: לחיצה עוברת לטאב, אלא אם כבר נמצאים בו
            const handlePress = () => {
              if (isFocused) return;
              navigateToTab(route.key);
            };

            // שלב 3: מציירים כרית אחת. הכרית של הטאב הפעיל לבנדר
            return (
              <Pressable
                key={route.key}
                onPress={handlePress}
                accessibilityRole="tab"
                accessibilityState={{ selected: isFocused }}
                accessibilityLabel={label}
                style={({ pressed }) => [
                  styles.pillow,
                  isFocused && styles.pillowActive,
                  pressed && !isFocused && styles.pillowPressed,
                ]}
              >
                <TabIcon
                  name={route.name}
                  color={isFocused ? colors.sofa.activeLabel : colors.sofa.label}
                />
                <Text style={[styles.label, isFocused && styles.labelActive]}>{label}</Text>
              </Pressable>
            );
          })}
        </View>
        <View style={styles.arm} />
      </View>

      {/* בסיס העץ של הספה */}
      <View style={styles.base} />
    </View>
  );
}

// משענת הגב: צורה מעוגלת עם קווי ריפוד וכפתורים, מצוירת ב־SVG
function SofaBackrest() {
  return (
    <Svg
      viewBox="0 0 360 46"
      preserveAspectRatio="none"
      style={styles.backrest}
      pointerEvents="none"
    >
      <Path
        d="M14 46C8 22 18 8 40 10c16-4 44-4 62 0 20-5 50-5 78-1 28-4 58-4 78 1 18-4 46-4 62 0 22-2 32 12 26 36z"
        fill={colors.sofa.back}
      />
      <Path
        d="M76 14v20M128 13v21M180 13v21M232 13v21M284 14v20"
        stroke={colors.sofa.tuft}
        strokeWidth={2}
        strokeLinecap="round"
      />
      {[102, 154, 206, 258].map((x) => (
        <Circle key={x} cx={x} cy={22} r={2.5} fill={colors.sofa.tuft} />
      ))}
    </Svg>
  );
}

type TabIconProps = { name: string; color: string };

// האייקון של כל טאב, לפי שם הקובץ של המסך
function TabIcon({ name, color }: TabIconProps) {
  const stroke = {
    stroke: color,
    strokeWidth: 2,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    fill: 'none',
  };

  return (
    <Svg width={22} height={22} viewBox="0 0 24 24">
      {name === 'index' && (
        <Path d="M4 11l8-7 8 7v8a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1z" {...stroke} />
      )}
      {name === 'shopping' && <Path d="M5 10h14l-1.5 9h-11zM9 10l3-6 3 6" {...stroke} />}
      {name === 'tasks' && (
        <Path
          d="M3.5 12a8.5 8.5 0 1 0 17 0 8.5 8.5 0 1 0-17 0M8.5 12.3l2.4 2.4 4.6-5"
          {...stroke}
        />
      )}
      {name === 'calendar' && (
        <>
          <Rect x={4} y={5} width={16} height={15} rx={3} {...stroke} />
          <Path d="M4 10h16M9 3v4M15 3v4" {...stroke} />
        </>
      )}
      {name === 'family' && (
        <Path
          d="M6 8a3 3 0 1 0 6 0 3 3 0 1 0-6 0M14.5 9a2.5 2.5 0 1 0 5 0 2.5 2.5 0 1 0-5 0M3 19c0-3.5 3-5.5 6-5.5s6 2 6 5.5M15 14c3 0 6 1.5 6 4.5"
          {...stroke}
        />
      )}
    </Svg>
  );
}

const styles = StyleSheet.create({
  sofa: {
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    backgroundColor: colors.wall,
  },
  backrest: {
    width: '90%',
    height: 34,
    marginBottom: -8,
  },
  seatRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    width: '100%',
  },
  arm: {
    width: 18,
    height: 68,
    marginHorizontal: -4,
    zIndex: 2,
    backgroundColor: colors.sofa.arm,
    borderTopLeftRadius: 14,
    borderTopRightRadius: 14,
    borderBottomLeftRadius: 6,
    borderBottomRightRadius: 6,
  },
  seat: {
    flex: 1,
    flexDirection: 'row',
    gap: spacing.xs,
    padding: 6,
    borderRadius: radius.lg,
    backgroundColor: colors.sofa.seat,
  },
  pillow: {
    flex: 1,
    minHeight: 52,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 2,
    borderRadius: radius.md,
  },
  pillowActive: {
    backgroundColor: colors.sofa.activePillow,
  },
  pillowPressed: {
    opacity: 0.7,
  },
  label: {
    fontFamily: fonts.bodyMedium,
    fontSize: 12,
    color: colors.sofa.label,
  },
  labelActive: {
    color: colors.sofa.activeLabel,
  },
  base: {
    width: '86%',
    height: 10,
    backgroundColor: colors.sofa.base,
    borderBottomLeftRadius: 5,
    borderBottomRightRadius: 5,
  },
});
