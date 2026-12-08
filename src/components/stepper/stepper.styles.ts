import { StyleSheet } from 'react-native';

import { HitTarget, Spacing } from '@/constants/theme';

export const styles = StyleSheet.create({
  stepper: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.one,
  },
  value: {
    minWidth: HitTarget,
    textAlign: 'center',
    fontVariant: ['tabular-nums'],
  },
});
