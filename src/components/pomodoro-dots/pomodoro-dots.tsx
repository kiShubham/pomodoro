import { View } from 'react-native';

import { ThemedView } from '@/components/themed-view/themed-view';

import { styles } from './pomodoro-dots.styles';

type PomodoroDotsProps = {
  completed: number;
  total: number;
};

export function PomodoroDots({ completed, total }: PomodoroDotsProps) {
  return (
    <View
      style={styles.row}
      accessible
      accessibilityLabel={`${completed} of ${total} pomodoros done`}>
      {Array.from({ length: total }, (_, index) => (
        <ThemedView key={index} type={index < completed ? 'accent' : 'border'} style={styles.dot} />
      ))}
    </View>
  );
}
