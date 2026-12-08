import { StyleSheet } from 'react-native';

import { HitTarget, Spacing } from '@/constants/theme';

export const styles = StyleSheet.create({
  row: {
    minHeight: HitTarget + Spacing.two,
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.three,
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.two,
  },
  text: {
    flex: 1,
    gap: Spacing.half,
  },
  trailing: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
  },
});
