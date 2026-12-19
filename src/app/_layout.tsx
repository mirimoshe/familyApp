import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { Platform, StyleSheet, View } from 'react-native';

import { colors, fontFiles } from '@/theme';

// מסך הפתיחה נשאר פתוח עד שהפונטים נטענים, כדי שלא יהבהב טקסט בפונט הלא נכון
SplashScreen.preventAutoHideAsync();

// בטלפון, הכיוון מימין לשמאל מגיע מההגדרה forcesRTL ב־app.json.
// בדפדפן (לתצוגה מקדימה בזמן פיתוח) מסמנים את הדף כעברית
if (Platform.OS === 'web' && typeof document !== 'undefined') {
  document.documentElement.dir = 'rtl';
  document.documentElement.lang = 'he';
}

// המסגרת של כל האפליקציה: טוענת פונטים ועוטפת את כל המסכים
export default function RootLayout() {
  // שלב 1: טוענים את הפונטים של Frank Ruhl Libre ו־Heebo
  const [fontsLoaded, fontError] = useFonts(fontFiles);

  // שלב 2: כשהטעינה נגמרה (או נכשלה) סוגרים את מסך הפתיחה
  useEffect(() => {
    if (fontsLoaded || fontError) SplashScreen.hideAsync();
  }, [fontsLoaded, fontError]);

  // שלב 3: עד שהפונטים מוכנים לא מציגים כלום (מסך הפתיחה עדיין מכסה)
  if (!fontsLoaded && !fontError) return null;

  // שלב 4: מציגים את הטאבים
  return (
    <View style={styles.root}>
      <StatusBar style="light" />
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(tabs)" />
      </Stack>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.wall,
  },
});
