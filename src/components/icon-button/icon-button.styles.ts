import { StyleSheet } from 'react-native';

import { HitTarget, Opacity, Radius } from '@/constants/theme';

export const styles = StyleSheet.create({
  button: {
    width: HitTarget,
    height: HitTarget,
    borderRadius: Radius.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  disabled: {
    opacity: Opacity.disabled,
  },
});
