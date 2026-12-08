import { StyleSheet } from 'react-native';

import { Radius, Spacing } from '@/constants/theme';

export const styles = StyleSheet.create({
  section: {
    gap: Spacing.two,
  },
  label: {
    paddingHorizontal: Spacing.three,
  },
  group: {
    borderRadius: Radius.md,
    overflow: 'hidden',
  },
  separator: {
    height: StyleSheet.hairlineWidth,
    marginLeft: Spacing.three,
  },
});
