import { StyleSheet, type AccessibilityRole } from 'react-native';

import { Fonts, FontScaleLimit, type ThemeColor } from '@/constants/theme';

export const styles = StyleSheet.create({
  display: {
    fontSize: 80,
    lineHeight: 88,
    fontFamily: Fonts.light,
    fontVariant: ['tabular-nums'],
    includeFontPadding: false,
  },
  title: { fontSize: 22, lineHeight: 28, fontFamily: Fonts.semibold },
  body: { fontSize: 16, lineHeight: 24, fontFamily: Fonts.regular },
  bodyStrong: { fontSize: 16, lineHeight: 24, fontFamily: Fonts.semibold },
  caption: { fontSize: 13, lineHeight: 18, fontFamily: Fonts.regular },
});

export type TypeVariant = keyof typeof styles;

export type TextPreset = {
  type: TypeVariant;
  color: ThemeColor;
  role?: AccessibilityRole;
  maxFontScale?: number;
};

export const textVariants = {
  body: { type: 'body', color: 'text' },
  bodySecondary: { type: 'body', color: 'textSecondary' },
  strong: { type: 'bodyStrong', color: 'text' },
  title: { type: 'title', color: 'text', role: 'header' },
  caption: { type: 'caption', color: 'textSecondary' },
  sectionHeader: { type: 'caption', color: 'textSecondary', role: 'header' },
  timer: { type: 'display', color: 'text', maxFontScale: FontScaleLimit.display },
  buttonLabel: { type: 'bodyStrong', color: 'text', maxFontScale: FontScaleLimit.chrome },
  accent: { type: 'bodyStrong', color: 'accent' },
  error: { type: 'caption', color: 'destructive' },
} satisfies Record<string, TextPreset>;

export type TextVariant = keyof typeof textVariants;
