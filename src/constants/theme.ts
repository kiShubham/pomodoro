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
    overlay: "#11111366",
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
    overlay: "#000000B3",
  },
} as const;

export type ThemeColor = keyof typeof Colors.light & keyof typeof Colors.dark;

export const Fonts = {
  thin: "Geist_100Thin",
  light: "Geist_300Light",
  regular: "Geist_400Regular",
  medium: "Geist_500Medium",
  semibold: "Geist_600SemiBold",
  bold: "Geist_700Bold",
} as const;

export type FontWeight = keyof typeof Fonts;

export const MonoFonts: Record<FontWeight, string> = {
  thin: "GeistMono_300Light",
  light: "GeistMono_300Light",
  regular: "GeistMono_400Regular",
  medium: "GeistMono_500Medium",
  semibold: "GeistMono_600SemiBold",
  bold: "GeistMono_700Bold",
};

export const SerifFonts: Record<FontWeight, string> = {
  thin: "NotoSerifGeorgian_300Light",
  light: "NotoSerifGeorgian_300Light",
  regular: "NotoSerifGeorgian_400Regular",
  medium: "NotoSerifGeorgian_500Medium",
  semibold: "NotoSerifGeorgian_600SemiBold",
  bold: "NotoSerifGeorgian_700Bold",
};

export const FontFamilies = {
  sans: Fonts,
  mono: MonoFonts,
  serif: SerifFonts,
} as const;

export type FontFamily = keyof typeof FontFamilies;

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
