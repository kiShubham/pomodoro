import "@/global.css";

import { Platform } from "react-native";

export const Colors = {
  light: {
    text: "#111113",
    background: "#ffffff",
    backgroundElement: "#F0F0F3",
    backgroundSelected: "#E0E1E6",
    textSecondary: "#60646C",
    accent: "#B4513A",
    accentMuted: "#B4513A1F",
    onAccent: "#ffffff",
    border: "#E0E1E6",
    destructive: "#C93B3B",
  },
  dark: {
    text: "#ffffff",
    background: "#000000",
    backgroundElement: "#212225",
    backgroundSelected: "#2E3135",
    textSecondary: "#B0B4BA",
    accent: "#E07A5F",
    accentMuted: "#E07A5F2E",
    onAccent: "#000000",
    border: "#2E3135",
    destructive: "#F06A6A",
  },
} as const;

export type ThemeColor = keyof typeof Colors.light & keyof typeof Colors.dark;

export const Fonts = Platform.select({
  ios: {
    sans: "system-ui",
    serif: "ui-serif",
    rounded: "ui-rounded",
    mono: "ui-monospace",
  },
  default: {
    sans: "normal",
    serif: "serif",
    rounded: "normal",
    mono: "monospace",
  },
  web: {
    sans: "var(--font-display)",
    serif: "var(--font-serif)",
    rounded: "var(--font-rounded)",
    mono: "var(--font-mono)",
  },
});

export const Spacing = {
  half: 2,
  one: 4,
  two: 8,
  three: 16,
  four: 24,
  five: 32,
  six: 64,
} as const;

export const MaxContentWidth = 800;
export const ScreenPadding = 20;

export const TypeScale = {
  display: { fontSize: 80, lineHeight: 88, fontWeight: "300" },
  title: { fontSize: 22, lineHeight: 28, fontWeight: "600" },
  body: { fontSize: 16, lineHeight: 24, fontWeight: "400" },
  bodyStrong: { fontSize: 16, lineHeight: 24, fontWeight: "600" },
  caption: { fontSize: 13, lineHeight: 18, fontWeight: "400" },
} as const;

export type TypeVariant = keyof typeof TypeScale;

export const FontScaleLimit = {
  display: 1.2,
  chrome: 1.3,
} as const;

export const Radius = {
  sm: 8,
  md: 12,
  lg: 20,
  full: 999,
} as const;

export const Elevation = {
  raised: {
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 2,
  },
} as const;

export const HitTarget = 44;

export const Opacity = {
  disabled: 0.4,
  quiet: 0.35,
} as const;

export const Stroke = {
  ring: 8,
  hairline: 1,
} as const;

export const Motion = {
  pressScale: 0.97,
  spring: { damping: 20, stiffness: 300 },
  phaseCrossfadeMs: 300,
} as const;
