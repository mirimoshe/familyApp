import { Tabs } from 'expo-router/js-tabs';

import { SofaTabBar } from '@/components/SofaTabBar';

// חמשת הטאבים של האפליקציה, עם הספה הכתומה במקום התפריט הרגיל.
// הסדר כאן הוא הסדר על הספה (מימין לשמאל)
export default function TabsLayout() {
  return (
    <Tabs tabBar={(props) => <SofaTabBar {...props} />} screenOptions={{ headerShown: false }}>
      <Tabs.Screen name="index" options={{ title: 'בית' }} />
      <Tabs.Screen name="shopping" options={{ title: 'קניות' }} />
      <Tabs.Screen name="tasks" options={{ title: 'מטלות' }} />
      <Tabs.Screen name="calendar" options={{ title: 'לוח שנה' }} />
      <Tabs.Screen name="family" options={{ title: 'משפחה' }} />
    </Tabs>
  );
}
