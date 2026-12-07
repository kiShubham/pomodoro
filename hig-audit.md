# HIG Audit: mobile-app

**Generated**: 2026-12-07
**Project**: /home/roxiler-systems/Learn/mobile-app
**Frameworks detected**: react-native
**Files scanned**: 18 code, 2 style, 3 config

**Quick stats**: 11 potential concerns, 19 positive patterns, 4 component usages detected across 2 HIG categories

## How to use this report

Concerns are probable problems found by static rules; positives and patterns only record what the code uses. Check each concern against the HIG reference under its category, then fix it or document why it does not apply. Automated findings do not establish HIG or accessibility conformance.

## Category: Foundations

*30 detections across 12 file(s): 11 concern(s), 19 positive(s)*

### Code Excerpts

**src/app/\_layout\.tsx**
~~~tsx
L3: import { useColorScheme } from 'react-native'; // ✓ good
L11: const colorScheme = useColorScheme(); // ✓ good
~~~

**src/app/explore\.tsx**
~~~tsx
L72: <ThemedText type="linkPrimary">Learn more</ThemedText> // ⚠ concern
L83: <Image // ⚠ concern
L96: <Image source={require('@/assets/images/react-logo.png')} style={styles.imageReact} /> // ⚠ concern
L98: <ThemedText type="linkPrimary">Learn more</ThemedText> // ⚠ concern
L105: <ThemedText type="code">useColorScheme()</ThemedText> hook lets you inspect what the // ✓ good
L109: <ThemedText type="linkPrimary">Learn more</ThemedText> // ⚠ concern
~~~

**src/components/animated\-icon\.tsx**
~~~tsx
L36: const image = <Image style={styles.image} source={require('@/assets/images/expo-logo.png')} />; // ⚠ concern
L102: <Image style={styles.glow} source={require('@/assets/images/logo-glow.png')} /> // ⚠ concern
L107: <Image style={styles.image} source={require('@/assets/images/expo-logo.png')} /> // ⚠ concern
~~~

**src/components/animated\-icon\.web\.tsx**
~~~tsx
L61: <Image style={styles.glow} source={require('@/assets/images/logo-glow.png')} /> // ⚠ concern
L69: <Image style={styles.image} source={require('@/assets/images/expo-logo.png')} /> // ⚠ concern
~~~

**src/components/app\-tabs\.tsx**
~~~tsx
L2: import { useColorScheme } from 'react-native'; // ✓ good
L7: const scheme = useColorScheme(); // ✓ good
~~~

**src/components/app\-tabs\.web\.tsx**
~~~tsx
L10: import { Pressable, useColorScheme, View, StyleSheet } from 'react-native'; // ✓ good
L51: const scheme = useColorScheme(); // ✓ good
~~~

**src/components/web\-badge\.tsx**
~~~tsx
L3: import { useColorScheme, StyleSheet } from 'react-native'; // ✓ good
L11: const scheme = useColorScheme(); // ✓ good
L18: <Image // ⚠ concern
~~~

**src/constants/theme\.ts**
~~~typescript
L27: export type ThemeColor = keyof typeof Colors.light & keyof typeof Colors.dark; // ✓ good
~~~

**src/hooks/use\-color\-scheme\.ts**
~~~typescript
L1: export { useColorScheme } from 'react-native'; // ✓ good
~~~

**src/hooks/use\-color\-scheme\.web\.ts**
~~~typescript
L2: import { useColorScheme as useRNColorScheme } from 'react-native'; // ✓ good
L7: export function useColorScheme() { // ✓ good
~~~

**src/hooks/use\-theme\.ts**
~~~typescript
L7: import { useColorScheme } from '@/hooks/use-color-scheme'; // ✓ good
L10: const scheme = useColorScheme(); // ✓ good
~~~

**src/global\.css**
~~~css
L2: --font-display: /* ✓ good */
L5: --font-mono: /* ✓ good */
L7: --font-rounded: 'SF Pro Rounded', 'Hiragino Maru Gothic ProN', Meiryo, 'MS PGothic', sans-serif; /* ✓ good */
L8: --font-serif: Georgia, 'Times New Roman', serif; /* ✓ good */
~~~

### HIG Reference

*Load reference from skill: hig-foundations*

## Category: Layout & Navigation

*4 detections across 2 file(s): 0 concern(s), 0 positive(s)*

### Code Excerpts

**src/app/index\.tsx**
~~~tsx
L3: import { SafeAreaView } from 'react-native-safe-area-context';
L34: <SafeAreaView style={styles.safeArea}>
L59: </SafeAreaView>
~~~

**src/components/external\-link\.tsx**
~~~tsx
L9: <Link
~~~

### HIG Reference

*Load reference from skill: hig-components-layout*
