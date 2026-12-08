import { SafeAreaView } from 'react-native-safe-area-context';

import { Text } from '@/components/text/text';
import { ThemedView } from '@/components/themed-view/themed-view';

import { styles } from './landing.styles';

export default function LandingPage() {
  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.content}>
        <Text variant="title" style={styles.centerText}>
          Pomodoro
        </Text>
        <Text variant="bodySecondary" style={styles.centerText}>
          Stay focused, one session at a time.
        </Text>
      </SafeAreaView>
    </ThemedView>
  );
}
