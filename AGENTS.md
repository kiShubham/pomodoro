This is an Expo/React Native mobile application. Prioritize mobile-first patterns, performance, and cross-platform compatibility.

## Expo has changed — do not trust your training data

Expo ships breaking changes every SDK release. APIs you remember are likely renamed, moved, or removed. Before writing any code that touches an Expo, EAS, or React Native API:

1. Read the major version of the `expo` package in `package.json`.
2. Fetch the matching versioned docs: `https://docs.expo.dev/versions/v<major>.0.0/`
3. For anything else, fetch https://docs.expo.dev/llms.txt — an index of all Expo docs with corrections to common LLM misconceptions. Follow its links to the specific page you need; never answer from memory.

## Commands

Use `bunx` instead of `npx` if the project uses bun (`bun.lock` present).

```bash
npx expo install <package>  # ALWAYS use instead of npm/yarn/pnpm/bun add — resolves SDK-compatible versions
npx expo start              # start the dev server
npx expo lint               # lint
npx tsc --noEmit            # typecheck
npx expo-doctor             # diagnose dependency and config issues
npx expo install --fix      # fix incompatible package versions
```

Run lint and typecheck before declaring any task done.

## Navigation & Routing

- Use **Expo Router** for all navigation. Routes live in `src/app/` — every file there is a screen, `_layout.tsx` files define navigators. Keep non-route code (components, hooks, utils) outside `src/app/`.
- Import `Link`, `router`, and `useLocalSearchParams` from `expo-router`.
- Docs: https://docs.expo.dev/router/introduction.md

## Styling

- Use React Native `StyleSheet.create` and style props only. **Do not use NativeWind, Tailwind, Uniwind, Tamagui, or `className`**, and do not install them.
- `src/constants/theme.ts` is the single source of design tokens (`Colors.light`/`Colors.dark`, `Fonts`, `Spacing`, …). Add new tokens there — for both light and dark — instead of inlining hex values or magic numbers in screens.
- Read colors with `useTheme()` from `@/hooks/use-theme`; reuse `Text` (`src/components/text`, pick a `variant` before passing `type`/`themeColor`) and `ThemedView` from `src/components/`.

## Same UI on iOS and Android

The app must look and behave the same on iOS and Android. This overrides any skill guidance about native or platform-divergent chrome (e.g. mobile-taste "chrome lags content", `per-platform-native` posture).

- Icons: only the `Icon` component (Ionicons via `@expo/vector-icons`); never `expo-symbols`, which draws different glyphs per platform.
- Font: the font tokens in `theme.ts` (`Fonts`, `MonoFonts`, `SerifFonts`) through `Text`, whose type scale lives in `text.styles.ts`; never system fonts or a per-platform font.
- Confirmations (e.g. delete task) use the `ConfirmDialog` component, never `Alert.alert` or action sheets.
- Tabs: use `Tabs` from `expo-router` (JavaScript tab bar) with our own tab bar component. Never `NativeTabs` / `expo-router/native-tabs`.
- Headers: one shared header style/component for every stack screen; never rely on platform default title alignment or back button.
- No platform-specific visual components or effects in UI: no `android_ripple`, no system `Switch`/pickers/`ActivityIndicator` when they render differently; build them from our components.
- Platform forks (`Platform.select`, `.ios.tsx`/`.android.tsx`) only for behavior, never for look.

## Component Structure

Each page/component gets its own folder: a UI-only `<component>.tsx` and a `<component>.styles.ts`, with all logic in `src/hooks/container/<feature>/use<Feature>.ts`. Follow the `component-structure` skill for any page/component work.

## Clean Code

- Small, single-purpose functions and components with self-explanatory names.
- DRY: reuse existing hooks, utils, components and theme tokens before writing new ones; extract anything repeated.
- Prefer early returns over nested conditionals.
- No dead code, unused imports or commented-out code.
- Explicit types for props and hook return values; no `any`.

## Comments

- Only UI `.tsx` files may have comments, and only for non-obvious UI decisions.
- Hooks, utils, styles, constants and types have no comments unless the code is genuinely non-obvious (e.g. a platform workaround).
- Never comment basic operations or restate what the code does.

## Building with EAS

Use EAS to build, sign, and submit the app in the cloud (`eas build`, `eas submit`) and to ship over-the-air updates (`eas update`) — no local Xcode or Android Studio required. Run EAS CLI as `bunx eas-cli <command>` in Bun projects, or `npx eas-cli@latest <command>` otherwise; substitute that for bare `eas` in docs examples.
Docs: https://docs.expo.dev/eas/index.md

## Rules

- If `ios/` and `android/` directories do not exist, they are generated (Continuous Native Generation). Never create or edit them by hand — configure native behavior in `app.json` and config plugins.
- Expo Go only includes its bundled native modules. After adding a library with native code, the app needs a development build: `npx expo run:ios|android` locally, or `eas build --profile development`.
- Prefer recommended Expo modules over third-party libraries, and check your available skills before adding dependencies. Docs: https://docs.expo.dev/versions/latest/index.md
