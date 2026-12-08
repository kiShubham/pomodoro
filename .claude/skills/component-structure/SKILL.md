---
name: component-structure
description: Refactor or build React Native pages/components into the project's standard structure - a per-component folder with a UI-only `.tsx` file and a `.styles.ts` stylesheet, with all logic owned by a custom hook under `src/hooks/container/<feature>/`. Use when refactoring an existing page or component (e.g. "refactor the login page"), splitting a file that holds multiple components, moving StyleSheet.create out of a screen, extracting logic into a hook, or adding a new page/component. Behavior-preserving only - never changes functionality, UI, or API contracts.
---

# component-structure: UI / Hook / Styles Separation

Every page and component is split into three responsibilities:

```text
.page.tsx  →  UI composition  →  custom hook  →  business/application logic
.page.tsx  →  .styles.ts      →  presentation styles
```

## Target structure

```text
<feature-or-component>/
├── <component>.tsx          (pages: <feature>.page.tsx)
└── <component>.styles.ts

src/hooks/
└── container/
    └── <feature>/
        └── use<Feature>.ts
```

Example:

```text
login/
├── login.page.tsx       → JSX/UI only
└── login.styles.ts      → Styles only

src/hooks/container/auth/useLogin.ts  → Login logic
```

Route files in `src/app/` stay thin: they re-export or render the page component. Keep the page folder outside `src/app/` unless the project already places it there.

## Responsibilities

### 1. `.tsx` file — UI only

It should:

- Import and call the relevant custom hook.
- Destructure only the values/functions the JSX needs.
- Render the JSX.
- Import and use styles from the sibling `.styles.ts` file.

It must not contain business logic, API logic, state-management logic, side effects, or style definitions.

```tsx
import { useLogin } from "@/hooks/container/auth/useLogin";
import { styles } from "./login.styles";

export default function LoginPage() {
  const { email, setEmail, submit, isPending } = useLogin();

  return (
    <View style={styles.container}>
      {/* ... */}
    </View>
  );
}
```

Theme-dependent values that are read at render time (e.g. `useTheme()` colors passed into a style prop) may stay in the `.tsx` as style composition — the stylesheet itself lives in `.styles.ts`.

### 2. Custom hook — all logic

Logic lives in the existing `src/hooks/container/<feature>/use<Feature>.ts` hooks. The hook owns:

- API interactions, TanStack Query usage, mutations
- Local state tied to business behavior
- Side effects
- Navigation logic
- Authentication logic
- Event-handler logic
- Data transformation
- Loading / error / success handling
- Any other non-presentational logic

Rules:

- If a hook already exists for the feature, reuse it. Do not duplicate its logic.
- Extract logic out of a component only when it is not already in a hook, and follow the naming and folder conventions of the existing files in `src/hooks/container/`.
- Do not change the existing hook architecture or a hook's public return shape unless the refactor strictly requires it.

### 3. `.styles.ts` — styles only

Contains the `StyleSheet.create(...)` definition and any theme/token imports it needs (`Spacing`, `Fonts`, etc. from `@/constants/theme`).

```ts
import { StyleSheet } from "react-native";
import { Spacing } from "@/constants/theme";

export const styles = StyleSheet.create({
  container: { flex: 1, padding: Spacing.four },
});
```

The `.tsx` imports it with `import { styles } from "./<component>.styles";`.

## Multiple components in one file

When a file holds several components sharing one `StyleSheet`, split them according to the target structure instead of preserving the old file layout: each component gets its own folder with its `.tsx` and `.styles.ts`, and its logic goes to the appropriate hook. Move each style key to the stylesheet of the component that uses it; a style shared by several components goes to the nearest common place rather than being copied.

## Process

1. Identify the page/feature component in scope.
2. Identify logic implemented inside the component.
3. Reuse the existing `hooks/container` hook if one exists.
4. Move missing business logic into the appropriate hook only when necessary.
5. Move `StyleSheet.create(...)` into `<component>.styles.ts`.
6. Keep the `.tsx` focused on UI composition.
7. Split unrelated components into separate files/folders when appropriate.
8. Update every import of the moved files (routes, barrels, other components).
9. Run `npx expo lint` and `npx tsc --noEmit`; both must pass.

## Constraints

- Do not change functionality, UI behavior, API behavior, or navigation behavior.
- Do not change the existing hook architecture.
- Do not rewrite or redesign components unnecessarily.
- Preserve existing imports, props, types, and behavior unless the refactor requires a change.
- Refactor only what the user scoped. If asked for one page (e.g. Login), do not touch other pages/components.
- Use `git mv` when moving a file into its folder so history is kept.
- No new comments in hooks or styles files; follow the comment rules in `AGENTS.md`.

## Strict rule for new work

When implementing new functionality on a page or refactoring one, never put business logic or stylesheet definitions into the page component. New logic goes into the feature's hook; new styles go into the `.styles.ts` file.
