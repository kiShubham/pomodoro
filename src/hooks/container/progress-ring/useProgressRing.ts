import { useEffect } from 'react';
import {
  interpolateColor,
  useAnimatedProps,
  useReducedMotion,
  useSharedValue,
  withTiming,
  type SharedValue,
} from 'react-native-reanimated';

import { Motion } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export type RingTone = 'focus' | 'break';

type UseProgressRingOptions = {
  progress: SharedValue<number>;
  tone: RingTone;
  size: number;
  strokeWidth: number;
};

export function useProgressRing({ progress, tone, size, strokeWidth }: UseProgressRingOptions) {
  const theme = useTheme();
  const reduceMotion = useReducedMotion();
  const toneValue = useSharedValue(tone === 'focus' ? 0 : 1);

  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const center = size / 2;

  useEffect(() => {
    const target = tone === 'focus' ? 0 : 1;
    toneValue.set(reduceMotion ? target : withTiming(target, { duration: Motion.phaseCrossfadeMs }));
  }, [tone, reduceMotion, toneValue]);

  const animatedProps = useAnimatedProps(() => ({
    strokeDashoffset: circumference * (1 - Math.min(Math.max(progress.value, 0), 1)),
    stroke: interpolateColor(toneValue.value, [0, 1], [theme.accent, theme.accentMuted]),
  }));

  return {
    animatedProps,
    radius,
    circumference,
    center,
    trackColor: theme.backgroundElement,
  };
}
