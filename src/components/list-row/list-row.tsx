import { SymbolView } from 'expo-symbols';
import type { ReactNode } from 'react';
import { Pressable, View } from 'react-native';

import { Text } from '@/components/text/text';
import { IconSize, Icons } from '@/constants/icons';
import { useTheme } from '@/hooks/use-theme';

import { styles } from './list-row.styles';

type ListRowProps = {
  title: string;
  subtitle?: string;
  value?: string;
  trailing?: ReactNode;
  showChevron?: boolean;
  onPress?: () => void;
  accessibilityHint?: string;
};

export function ListRow({
  title,
  subtitle,
  value,
  trailing,
  showChevron = false,
  onPress,
  accessibilityHint,
}: ListRowProps) {
  const theme = useTheme();

  const content = (
    <>
      <View style={styles.text}>
        <Text numberOfLines={1}>{title}</Text>
        {subtitle && (
          <Text variant="caption" numberOfLines={1}>
            {subtitle}
          </Text>
        )}
      </View>
      <View style={styles.trailing}>
        {value && (
          <Text variant="bodySecondary" numberOfLines={1}>
            {value}
          </Text>
        )}
        {trailing}
        {showChevron && (
          <SymbolView name={Icons.chevronRight} size={IconSize.sm} tintColor={theme.textSecondary} />
        )}
      </View>
    </>
  );

  if (!onPress) return <View style={styles.row}>{content}</View>;

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={value ? `${title}, ${value}` : title}
      accessibilityHint={accessibilityHint}
      android_ripple={{ color: theme.backgroundSelected }}
      style={({ pressed }) => [styles.row, pressed && { backgroundColor: theme.backgroundSelected }]}>
      {content}
    </Pressable>
  );
}
