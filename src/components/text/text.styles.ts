import { StyleSheet, type AccessibilityRole } from 'react-native';

import { FontScaleLimit, TypeScale, type ThemeColor, type TypeVariant } from '@/constants/theme';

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

export const styles = StyleSheet.create({
  display: { ...TypeScale.display, fontVariant: ['tabular-nums'], includeFontPadding: false },
  title: TypeScale.title,
  body: TypeScale.body,
  bodyStrong: TypeScale.bodyStrong,
  caption: TypeScale.caption,
});
