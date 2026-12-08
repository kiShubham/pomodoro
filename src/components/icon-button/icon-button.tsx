import { Pressable } from 'react-native';
import Animated from 'react-native-reanimated';

import { Icon } from '@/components/icon/icon';
import type { IconKey } from '@/constants/icons';
import type { ThemeColor } from '@/constants/theme';
import { usePressable } from '@/hooks/container/pressable/usePressable';
import type { HapticKind } from '@/services/haptics/haptics';

import { styles } from './icon-button.styles';

type IconButtonProps = {
  icon: IconKey;
  accessibilityLabel: string;
  onPress: () => void;
  color?: ThemeColor;
  haptic?: HapticKind;
  disabled?: boolean;
};

export function IconButton({
  icon,
  accessibilityLabel,
  onPress,
  color = 'text',
  haptic,
  disabled = false,
}: IconButtonProps) {
  const pressable = usePressable({ onPress, haptic });

  return (
    <Pressable
      onPress={pressable.onPress}
      onPressIn={pressable.onPressIn}
      onPressOut={pressable.onPressOut}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      accessibilityState={{ disabled }}>
      <Animated.View style={[styles.button, disabled && styles.disabled, pressable.animatedStyle]}>
        <Icon name={icon} color={color} />
      </Animated.View>
    </Pressable>
  );
}
