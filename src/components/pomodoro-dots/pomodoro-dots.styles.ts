import { StyleSheet } from 'react-native';

import { Radius, Spacing } from '@/constants/theme';

export const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: Spacing.one,
  },
  dot: {
    width: Spacing.two,
    height: Spacing.two,
    borderRadius: Radius.full,
  },
});
