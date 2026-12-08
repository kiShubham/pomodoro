import { useAnimatedStyle, useReducedMotion, useSharedValue, withSpring } from 'react-native-reanimated';

import { Motion } from '@/constants/theme';
import { triggerHaptic, type HapticKind } from '@/services/haptics/haptics';

type UsePressableOptions = {
  onPress?: () => void;
  haptic?: HapticKind;
};

export function usePressable({ onPress, haptic = 'none' }: UsePressableOptions) {
  const reduceMotion = useReducedMotion();
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const animateTo = (value: number) => {
    if (reduceMotion) return;
    scale.set(withSpring(value, Motion.spring));
  };

  return {
    animatedStyle,
    onPressIn: () => animateTo(Motion.pressScale),
    onPressOut: () => animateTo(1),
    onPress: () => {
      triggerHaptic(haptic);
      onPress?.();
    },
  };
}
