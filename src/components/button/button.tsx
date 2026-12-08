import { Pressable } from 'react-native';
import Animated from 'react-native-reanimated';

import { Text } from '@/components/text/text';
import { usePressable } from '@/hooks/container/pressable/usePressable';
import { useTheme } from '@/hooks/use-theme';
import type { HapticKind } from '@/services/haptics/haptics';

import { getButtonColors, styles, type ButtonSize, type ButtonVariant } from './button.styles';

type ButtonProps = {
  label: string;
  onPress: () => void;
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  haptic?: HapticKind;
  disabled?: boolean;
  accessibilityHint?: string;
};

export function Button({
  label,
  onPress,
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  haptic,
  disabled = false,
  accessibilityHint,
}: ButtonProps) {
  const theme = useTheme();
  const colors = getButtonColors(theme, variant);
  const pressable = usePressable({ onPress, haptic });

  return (
    <Pressable
      onPress={pressable.onPress}
      onPressIn={pressable.onPressIn}
      onPressOut={pressable.onPressOut}
      disabled={disabled}
      style={fullWidth && styles.fullWidth}
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityHint={accessibilityHint}
      accessibilityState={{ disabled }}>
      <Animated.View
        style={[
          styles.button,
          styles[size],
          { backgroundColor: colors.background, borderColor: colors.border },
          disabled && styles.disabled,
          pressable.animatedStyle,
        ]}>
        <Text variant="buttonLabel" style={{ color: colors.label }} numberOfLines={1}>
          {label}
        </Text>
      </Animated.View>
    </Pressable>
  );
}
