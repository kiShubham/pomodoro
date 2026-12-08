import { StyleSheet } from 'react-native';

import { Elevation, Radius, ScreenPadding, Spacing, Stroke } from '@/constants/theme';

const DIALOG_MAX_WIDTH = 360;

export const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: ScreenPadding,
  },
  backdrop: {
    ...StyleSheet.absoluteFill,
  },
  panel: {
    width: '100%',
    maxWidth: DIALOG_MAX_WIDTH,
    gap: Spacing.four,
    padding: Spacing.four,
    borderRadius: Radius.lg,
    borderWidth: Stroke.hairline,
    ...Elevation.raised,
  },
  text: {
    gap: Spacing.two,
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: Spacing.two,
  },
});
