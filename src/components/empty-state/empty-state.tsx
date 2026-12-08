import { View } from 'react-native';

import { Button } from '@/components/button/button';
import { Text } from '@/components/text/text';

import { styles } from './empty-state.styles';

type EmptyStateProps = {
  title: string;
  message?: string;
  actionLabel?: string;
  onAction?: () => void;
};

export function EmptyState({ title, message, actionLabel, onAction }: EmptyStateProps) {
  return (
    <View style={styles.container}>
      <View style={styles.text}>
        <Text variant="title" style={styles.centered}>
          {title}
        </Text>
        {message && (
          <Text variant="bodySecondary" style={styles.centered}>
            {message}
          </Text>
        )}
      </View>
      {actionLabel && onAction && <Button label={actionLabel} onPress={onAction} variant="secondary" />}
    </View>
  );
}
