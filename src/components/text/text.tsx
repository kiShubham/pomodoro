import { Text as NativeText, type TextProps as NativeTextProps } from 'react-native';

import type { ThemeColor } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

import { styles, textVariants, type TextPreset, type TextVariant, type TypeVariant } from './text.styles';

export type TextProps = NativeTextProps & {
  variant?: TextVariant;
  type?: TypeVariant;
  themeColor?: ThemeColor;
};

export function Text({
  variant = 'body',
  type,
  themeColor,
  style,
  maxFontSizeMultiplier,
  accessibilityRole,
  ...rest
}: TextProps) {
  const theme = useTheme();
  const preset: TextPreset = textVariants[variant];

  return (
    <NativeText
      style={[{ color: theme[themeColor ?? preset.color] }, styles[type ?? preset.type], style]}
      maxFontSizeMultiplier={maxFontSizeMultiplier ?? preset.maxFontScale}
      accessibilityRole={accessibilityRole ?? preset.role}
      {...rest}
    />
  );
}
