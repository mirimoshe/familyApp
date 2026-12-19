import { FrankRuhlLibre_700Bold } from '@expo-google-fonts/frank-ruhl-libre/700Bold';
import { FrankRuhlLibre_900Black } from '@expo-google-fonts/frank-ruhl-libre/900Black';
import { Heebo_400Regular } from '@expo-google-fonts/heebo/400Regular';
import { Heebo_500Medium } from '@expo-google-fonts/heebo/500Medium';
import { Heebo_600SemiBold } from '@expo-google-fonts/heebo/600SemiBold';

// קבצי הפונטים שנטענים כשהאפליקציה עולה (ראו src/app/_layout.tsx)
export const fontFiles = {
  FrankRuhlLibre_700Bold,
  FrankRuhlLibre_900Black,
  Heebo_400Regular,
  Heebo_500Medium,
  Heebo_600SemiBold,
};

// השמות שמשתמשים בהם בעיצוב: Frank Ruhl Libre לכותרות, Heebo לטקסט
export const fonts = {
  heading: 'FrankRuhlLibre_900Black',
  headingBold: 'FrankRuhlLibre_700Bold',
  body: 'Heebo_400Regular',
  bodyMedium: 'Heebo_500Medium',
  bodySemiBold: 'Heebo_600SemiBold',
} as const;
