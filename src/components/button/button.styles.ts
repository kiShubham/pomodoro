import { StyleSheet } from 'react-native';

import { Colors, HitTarget, Opacity, Radius, Spacing, Stroke } from '@/constants/theme';

type Palette = (typeof Colors)[keyof typeof Colors];

type ButtonColors = {
  background: string;
  label: string;
  border: string;
};

const buttonColorMap = {
  primary: (theme: Palette) => ({ background: theme.accent, label: theme.onAccent, border: theme.accent }),
  secondary: (theme: Palette) => ({
    background: theme.backgroundElement,
    label: theme.text,
    border: theme.backgroundElement,
  }),
  outline: (theme: Palette) => ({ background: 'transparent', label: theme.text, border: theme.border }),
  plain: (theme: Palette) => ({ background: 'transparent', label: theme.accent, border: 'transparent' }),
  destructive: (theme: Palette) => ({
    background: theme.destructive,
    label: theme.onAccent,
    border: theme.destructive,
  }),
} satisfies Record<string, (theme: Palette) => ButtonColors>;

export type ButtonVariant = keyof typeof buttonColorMap;
export type ButtonSize = 'md' | 'lg';

export function getButtonColors(theme: Palette, variant: ButtonVariant): ButtonColors {
  return buttonColorMap[variant](theme);
}

export const styles = StyleSheet.create({
  button: {
    borderRadius: Radius.full,
    borderWidth: Stroke.hairline,
    alignItems: 'center',
    justifyContent: 'center',
  },
  md: {
    minHeight: HitTarget,
    minWidth: HitTarget * 2,
    paddingHorizontal: Spacing.four,
    paddingVertical: Spacing.two,
  },
  lg: {
    minHeight: HitTarget + Spacing.three,
    minWidth: HitTarget * 3,
    paddingHorizontal: Spacing.five,
    paddingVertical: Spacing.three,
  },
  fullWidth: {
    alignSelf: 'stretch',
  },
  disabled: {
    opacity: Opacity.disabled,
  },
});
