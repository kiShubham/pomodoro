import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

import { styles } from './landing.styles';

export default function LandingPage() {
  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.content}>
        <ThemedText type="title" style={styles.centerText}>
          Pomodoro
        </ThemedText>
        <ThemedText themeColor="textSecondary" style={styles.centerText}>
          Stay focused, one session at a time.
        </ThemedText>
      </SafeAreaView>
    </ThemedView>
  );
}
