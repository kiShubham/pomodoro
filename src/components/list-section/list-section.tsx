import { Children, Fragment, type ReactNode } from 'react';
import { View } from 'react-native';

import { Text } from '@/components/text/text';
import { ThemedView } from '@/components/themed-view/themed-view';

import { styles } from './list-section.styles';

type ListSectionProps = {
  title?: string;
  footer?: string;
  children: ReactNode;
};

export function ListSection({ title, footer, children }: ListSectionProps) {
  const rows = Children.toArray(children);

  return (
    <View style={styles.section}>
      {title && (
        <Text variant="sectionHeader" style={styles.label}>
          {title}
        </Text>
      )}
      <ThemedView type="backgroundElement" style={styles.group}>
        {rows.map((row, index) => (
          <Fragment key={index}>
            {index > 0 && <ThemedView type="border" style={styles.separator} />}
            {row}
          </Fragment>
        ))}
      </ThemedView>
      {footer && (
        <Text variant="caption" style={styles.label}>
          {footer}
        </Text>
      )}
    </View>
  );
}
