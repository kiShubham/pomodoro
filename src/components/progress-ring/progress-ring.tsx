import type { ReactNode } from 'react';
import { View } from 'react-native';
import Animated, { type SharedValue } from 'react-native-reanimated';
import Svg, { Circle } from 'react-native-svg';

import { Stroke } from '@/constants/theme';
import { useProgressRing, type RingTone } from '@/hooks/container/progress-ring/useProgressRing';

import { styles } from './progress-ring.styles';

const AnimatedCircle = Animated.createAnimatedComponent(Circle);

type ProgressRingProps = {
  progress: SharedValue<number>;
  size: number;
  tone?: RingTone;
  strokeWidth?: number;
  accessibilityLabel?: string;
  children?: ReactNode;
};

export function ProgressRing({
  progress,
  size,
  tone = 'focus',
  strokeWidth = Stroke.ring,
  accessibilityLabel,
  children,
}: ProgressRingProps) {
  const { animatedProps, radius, circumference, center, trackColor } = useProgressRing({
    progress,
    tone,
    size,
    strokeWidth,
  });

  return (
    <View
      style={[styles.container, { width: size, height: size }]}
      accessible={Boolean(accessibilityLabel)}
      accessibilityRole="progressbar"
      accessibilityLabel={accessibilityLabel}>
      <Svg width={size} height={size} style={styles.ring}>
        <Circle
          cx={center}
          cy={center}
          r={radius}
          stroke={trackColor}
          strokeWidth={strokeWidth}
          fill="none"
        />
        <AnimatedCircle
          cx={center}
          cy={center}
          r={radius}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          fill="none"
          animatedProps={animatedProps}
        />
      </Svg>
      <View style={styles.content}>{children}</View>
    </View>
  );
}
