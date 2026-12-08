import { SymbolView } from 'expo-symbols';
import { Pressable } from 'react-native';
import Animated from 'react-native-reanimated';

import { IconSize, Icons, type IconKey } from '@/constants/icons';
import type { ThemeColor } from '@/constants/theme';
import { usePressable } from '@/hooks/container/pressable/usePressable';
import { useTheme } from '@/hooks/use-theme';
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
  const theme = useTheme();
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
        <SymbolView name={Icons[icon]} size={IconSize.md} tintColor={theme[color]} />
      </Animated.View>
    </Pressable>
  );
}
