# MOBILE-DESIGN.md: Pomodoro & Focus App

> **Status (2026-12-08):** design tokens written to `src/constants/theme.ts` and base
> components built (§7 Components) using the proposed defaults. Open decisions in §9 are
> still pending; changing any of them is a token edit, not a component edit.
> Screens, navigation and data layer are not built yet.
> Once approved, this file is the design source of truth: every skill (mobile-taste,
> mobile-design-system, mobile-design-review…) reads it before any UI decision.
> Styling rule (see AGENTS.md): React Native `StyleSheet` only, tokens in
> `src/constants/theme.ts`, no NativeWind/Tailwind.

Stack (detected): Expo SDK 58 · Expo Router · React 19 / RN 0.88 ·
Reanimated 4 + Gesture Handler · @expo/vector-icons (Ionicons) · expo-image · React Compiler on ·
typed routes on.

---

## 1. App Read (mobile-taste §0)

```
APP READ: productivity / wellbeing utility for students and knowledge workers,
          calm "quiet instrument" language, leaning StyleSheet + theme.ts tokens + our own cross-platform chrome.
platforms: iOS first-class · Android first-class · web best-effort
posture:   unified-brand, identical on iOS and Android: own JS tab bar (expo-router `Tabs`) and one shared header style, no native tabs
offline:   N/A - fully offline: on-device expo-sqlite only, no network layer, no accounts, no sync
```

**Context of use:** phone face-up on a desk or in hand for a few seconds, then
ignored for 25 minutes. The app is glanced at, not browsed. So: one big
number, one primary button, almost nothing else.

**Anti-defaults we are deliberately avoiding:** tomato-red everywhere, confetti on
every session, three-slide onboarding, "Welcome back!" header, 5 tabs + FAB, card
stacks on the stats screen, emoji icons.

### Dials

| Dial | Value | Why |
|---|---|---|
| `DESIGN_EXPRESSION` | **5** | Branded content (the dial, the accent, type) with quiet, conventional chrome. Chrome is our own JS tab bar + shared header so iOS and Android look the same (project rule, overrides mobile-taste 1.C). |
| `MOTION_INTENSITY` | **4** | Motion is motivated only by time passing (ring progress) and state change (focus → break). Reduced motion honored. |
| `VISUAL_DENSITY` | **3** | Airy. The timer screen is nearly empty on purpose; Stats is the densest screen and still moderate. |

**Signature element (1 per screen budget):** the **focus dial** on the Focus screen,
a thin progress ring around a large tabular-figure countdown. Every other screen
stays quiet.

---

## 2. Jobs to be done → containers (mobile-nav-plan)

| # | Job | Frequency | Container (decision-tree step) |
|---|---|---|---|
| 0 | First launch: pick session length and daily goal, opt in to notifications | once | **Full-screen route group** (step 5): `(onboarding)`, shown only until completed |
| 1 | Start / pause / skip a focus session | many times a day | **Tab root** (step 1): Focus |
| 2 | Choose what I'm working on before starting | most sessions | **Bottom sheet** (step 4): parent timer must stay visible, < 1 screen, no internal nav |
| 3 | Manage my task list (add, estimate pomodoros, complete) | daily | **Tab root** (step 1): Tasks |
| 4 | See a task's sessions / edit it | occasional | **Push** (step 2): `task/[id]` |
| 5 | Add a task | daily | **Modal** (step 3): self-contained create task |
| 6 | Review today / this week | daily, end of day | **Tab root** (step 1): Stats |
| 7 | Session finished: what now? (break / next / done) | every session | **Modal** (step 3), own `sheet` component, explicit close |
| 8 | Change durations, sounds, notifications | rare | **Push** from a gear in the Focus header (step 2); never a tab |

---

## 3. Nav Read

```
NAV READ
platforms: iOS + Android (web: best-effort)
tabs (3): Focus · Tasks · Stats
src/app/
  _layout.tsx                    root Stack: Stack.Protected (onboarding | app) + modals; ThemeProvider; GestureHandlerRootView
  (onboarding)/
    index        Onboarding      single screen; guard: !onboardingCompleted; completes → replace to (tabs)
  (tabs)/
    _layout.tsx                  expo-router Tabs + custom tab-bar component: Focus · Tasks · Stats
    index        Focus           → push settings · opens sheet task-picker · auto-opens session-complete
    tasks        Tasks           → push task/[id]
    stats        Stats           (no drill-down in v1)
  task/[id]                      push; task detail + edit inline
  task/new                       modal (transparentModal + own sheet), Cancel + Save, 1 step
  settings/index                 push; grouped list
  settings/timer                 push; focus / short break / long break / rounds
  settings/sounds                push; end chime, tick, volume
  task-picker                    sheet (transparentModal + own sheet, half height, drag to dismiss) from Focus
  session-complete               modal (transparentModal + own sheet), explicit Close; actions: Start break · Skip break · Done
entry points: settings ← gear (Focus header right) · task/new ← + (Tasks header right)
              task-picker ← tap the task label under the dial
sheets: task-picker
deep links: <app.json scheme>://task/:id · <app.json scheme>://focus (opened from the end-of-session notification)
android back: default pop everywhere; task/new confirms discard (confirm-dialog) only when fields are dirty
max taps to any core screen: 2
```

**Contentious calls, justified**
- **3 tabs, not 4-5:** there are exactly three recurring destinations. A Profile tab
  would only hold settings (banned as a tab).
- **No FAB:** the core action is *Start*, which is the big button on Focus.
  Creating tasks is secondary and lives in the Tasks header.
- **task-picker is a sheet, not a modal:** the user picks one row and returns, and
  seeing the timer behind it keeps the context. If it ever needs search + create
  inside it, it gets promoted to a modal.
- **session-complete is a modal, not an Alert:** it carries the end-of-session
  summary (the "peak" moment) and three actions, so `Alert.alert` is the wrong tool.
- **Onboarding is ONE screen, not slides:** it asks for the only three things worth
  personalising (focus length, daily goal, notifications) and opens Focus. "Use defaults"
  skips it in one tap. It is a `Stack.Protected` route group so it never sits in the back
  stack, and Android back from it exits the app. No `(auth)` group: no accounts.
- **Own sheet, not native pageSheet/formSheet:** native sheet presentations look different on
  iOS and Android. All modals and the sheet are `transparentModal` routes that render our
  `sheet` component (Reanimated slide-up, Gesture Handler drag-to-dismiss, backdrop tap and
  Android back close it), so both platforms match.

**Diff vs current code (never-change-silently list):**
- Root `_layout.tsx` is a plain Stack today; it gains `(tabs)` + the modal/sheet routes.
- `src/app/index.tsx` currently renders the placeholder `screens/landing` page. It moves to
  `(tabs)/index.tsx` and renders Focus; `screens/landing` is deleted (replaced by `(onboarding)`).
- `assets/images/tabIcons` was removed with the template; tab icons come from the Ionicons `Icons` map.

---

## 4. Design System (mobile-design-system)

**Written to `src/constants/theme.ts`** (the only token file) with the proposed defaults below.
Exports: `Colors` (light/dark, key-identical), `Fonts`, `Spacing`, `MaxContentWidth`,
`ScreenPadding` (20), `FontWeight`, `MonoFonts`, `SerifFonts`, `FontFamilies` + `FontFamily`, `FontScaleLimit`, `Radius`, `Elevation`,
`HitTarget` (44), `Opacity` (`disabled`, `quiet` for quiet mode), `Stroke` (ring, hairline),
`Motion` (press scale, spring, phase cross-fade). Icon names live in `src/constants/icons.ts`
(one Ionicons map from `@expo/vector-icons`, identical glyphs on iOS and Android, rendered by the `icon` component). `BottomTabInset` was removed with the
template tabs. Applied value change: light `text` `#000000` → `#111113` (§9 item 2).

All values go into `src/constants/theme.ts`, extending what is there. **Existing
token names are kept** (`text`, `background`, `backgroundElement`,
`backgroundSelected`, `textSecondary`, `Spacing.*`, `Fonts`).

### SAFE choices (and why safe is right here)
A focus app should disappear. Safe defaults keep attention on the number.
- **Fonts:** Geist (sans, default), Geist Mono and Noto Serif Georgian, from `@expo-google-fonts/*`, all loaded
  with `useFonts` in `useAppFonts` before the splash hides. Chosen over system fonts so iOS and Android render the
  same face. `Fonts` / `MonoFonts` / `SerifFonts` map weights (`thin`…`bold`) to loaded family names, grouped in
  `FontFamilies`; the type
  scale sets `fontFamily` per weight, never `fontWeight`. Runtime loading (not the config plugin)
  so it works in Expo Go and on web; switch to the `expo-font` config plugin once we use dev builds.
- **Chrome:** expo-router JS `Tabs` with our own `tab-bar` component and one shared header style, identical on both platforms.
- **One cool gray family:** the existing slate-like ramp already in theme.ts.
- **Spacing:** existing `Spacing` scale (4/8/16/24/32/64). Screen padding locked at **20**.
- **Icons:** one family, Ionicons from `@expo/vector-icons`, outline style. Chosen over
  `expo-symbols` because SF Symbols (iOS) and Material Symbols (Android) draw different
  glyphs; Ionicons are identical on both. Never mix icon sets.

**Splash:** `app.json` → `expo-splash-screen` uses `#ffffff` (light) / `#000000` (dark), mirroring
`Colors.light.background` / `Colors.dark.background` (app.json cannot import theme.ts, so change
both together). Splash image: the logo in `accent` (`splash-icon.png` light, `splash-icon-dark.png` dark), 120 wide.

**Logo / app icon:** the focus dial as a mark: a ring 3/4 filled clockwise from 12 o'clock with round
caps, a faint track for the rest, and a center dot (the focus point). App icon = white mark on
`accent` (light) `#B4513A`, same image on iOS and Android (Android adaptive: white foreground on a
`#B4513A` background, monochrome variant for themed icons). No tomato, no gradient.

### Colors: new semantic tokens (key-identical in light and dark)

| Token | Light | Dark | Use |
|---|---|---|---|
| `text` (existing) | `#000000` → propose `#111113` | `#ffffff` | Body, the countdown |
| `textSecondary` (existing) | `#60646C` | `#B0B4BA` | Labels, captions |
| `background` (existing) | `#ffffff` | `#000000` | Screens |
| `backgroundElement` (existing) | `#F0F0F3` | `#212225` | Grouped rows, ring track |
| `backgroundSelected` (existing) | `#E0E1E6` | `#2E3135` | Pressed / selected rows |
| **`accent`** (new) | `#B4513A` | `#E07A5F` | The ring, Start button, today's bar. 10% rule. |
| **`accentMuted`** (new) | accent @ 12% | accent @ 18% | Break-phase ring, selected chips |
| **`onAccent`** (new) | `#ffffff` | `#000000` | Text on the Start button |
| **`border`** (new) | `#E0E1E6` | `#2E3135` | Hairline separators |
| **`destructive`** (new) | `#C93B3B` | `#F06A6A` | Delete task only |

Contrast checked: accent on white **5.0:1**, on `backgroundElement` 4.4:1 (large
text / UI only); dark accent on black **7.1:1**. White on accent 5.0:1.
Accent saturation 51% (light) / 68% (dark), under the 80% cap. A muted terracotta
nods to the tomato without being alarm-red; **red stays reserved for destructive.**
*Changing `text` light from pure black to near-black is a token value change: flagged,
needs your OK.*

### Type scale (defined in `src/components/text/text.styles.ts`, not theme.ts): 4 sizes, 2 weights (+300 for the countdown risk)

| Role | Size / line | Weight | Notes |
|---|---|---|---|
| `display` | 80 / 88 | 300 | Countdown only. `fontVariant: ['tabular-nums']` so digits don't jiggle. `maxFontSizeMultiplier: 1.2`. |
| `title` | 22 / 28 | 600 | Section headers, sheet titles |
| `body` | 16 / 24 | 400 | Everything else. Unbounded Dynamic Type. |
| `bodyStrong` | 16 / 24 | 600 | Button labels, stepper values, emphasis inside body text |
| `caption` | 13 / 18 | 400 | Labels, stat units |

`Text` (`src/components/text`) styles with these scale steps through its `type` prop, and
adds semantic `variant` presets (type + color + a11y role + font-scale bound): `body`,
`bodySecondary`, `strong`, `title`, `caption`, `sectionHeader`, `timer`, `buttonLabel`,
`accent`, `error`. Explicit `type` / `themeColor` / `accessibilityRole` override the preset.

### Radius, elevation
- **`Radius`**: `sm 8` (chips, inputs) · `md 12` (rows, buttons) · `lg 20` (sheet
  corners) · `full 999` (Start button, ring caps). Shape lock by role.
- **`Elevation`**: one level only (`raised`: iOS soft shadow + Android `elevation: 2`,
  always paired). Default grouping is whitespace + hairline `border`, not cards.

### Haptics vocabulary (`expo-haptics`)
- Selection: duration stepper, task-picker row choice
- Light impact: Start, Pause, Resume
- Notification success: session completes in foreground
- Never: tab switches, navigation, list taps

### Motion posture (MOTION 4)
- Ring progress animated on the UI thread (Reanimated shared value driven from
  `endsAt`, not from a JS tick).
- Focus → break: ring cross-fades accent → accentMuted (300 ms spring), nothing else moves.
- Press feedback: spring scale 0.97 on every Pressable.
- `useReducedMotion`: ring jumps per second, cross-fade becomes instant.

### RISKS (deliberate departures)
```
RISK: OLED pure-black dark mode (#000000) kept as the primary night theme
gain: the app is often used at night next to a laptop; true black = no glow, real battery saving on OLED
cost: elevation can't come from shadows in dark mode; separation must come from borders/backgroundElement
```
```
RISK: "Quiet mode" while a session runs - everything except the dial, the task label and Pause dims to 35% opacity
gain: the screen literally gets out of the way; strongest expression of the product's purpose
cost: settings gear / tabs are less discoverable mid-session; must stay >= 44pt and fully accessible (opacity only, never disabled)
```
```
RISK: Geist Light (300) 80pt countdown instead of the usual bold timer
gain: calm, instrument-like; distinct from every red bold Pomodoro clone
cost: thin weight can look weak on low-density screens; fallback is Geist Regular for both platforms (never per platform)
```

### Coherence check
- **Peak-end moment:** mobile-taste's productivity bias says *avoid celebration
  modals*, so the finish is understated: ring closes, one success haptic, a session-complete sheet with
  a plain, specific summary ("25 min on Thesis outline. 3 of 4 today."). No confetti,
  no streak guilt.
- Quiet mode + Dynamic Type: dimmed controls still scale; fine.

---

## 5. Key screens (UX notes)

**Focus (signature screen)**
```
 ┌───────────────────────────┐
 │                       ⚙   │  native header, gear only, no title text
 │                           │
 │        ╭───────────╮      │
 │      ╱   24:13      ╲     │  ring = accent, track = backgroundElement
 │      ╲   FOCUS 2/4  ╱     │  caption: phase + round
 │        ╰───────────╯      │
 │    Thesis outline  ▾      │  task label → task-picker sheet
 │                           │
 │   [  Skip  ]  ( Pause )   │  primary in thumb zone; Start/Pause = accent pill
 │ ──────────────────────────│
 │  Focus     Tasks    Stats │  custom tab bar (JS Tabs)
 └───────────────────────────┘
```
- First thing noticed: the number. Primary action in the bottom third.
- Idle state: duration shown (25:00), Start button, "No task" label that is still tappable.

**Tasks**: plain list (FlatList), each row = title, `●●○○` pomodoro estimate vs done,
swipe to complete. Empty state centered: one line + "Add a task" button.

**Stats**: one hero metric (with progress toward the daily goal, e.g. "3 of 4") ("2 h 10 m focused today"), a 7-day bar chart
(today's bar in accent, other days in `backgroundElement`), then a short list
of today's sessions. No stat-triplet dashboard. Empty state: "Your first session
will show up here."

**Onboarding (first launch only, single screen)**
```
 ┌───────────────────────────┐
 │                           │
 │  Pomodoro                 │  title, top-left, no "Welcome!" voice
 │  Work in focused blocks   │  one line, bodySecondary
 │  with short breaks.       │
 │                           │
 │  Focus length   − 25 min +│  list-section + stepper (5-90, step 5)
 │  Daily goal     − 4      +│  pomodoros per day (1-16)
 │  Notify me when           │  switch-row; turning it ON asks for
 │  time is up        [ on ] │  notification permission right there
 │                           │
 │  ( Start focusing )       │  primary, lg, fullWidth, thumb zone
 │     Use defaults          │  plain button
 └───────────────────────────┘
```
- Saves `focusMin`, `dailyGoal`, `notificationsPrimed` and `onboardingCompleted` to the kv
  store, then `router.replace` to Focus. "Use defaults" saves only `onboardingCompleted`.
- Permission is primed at intent: only when the user turns the switch on. If they skip it,
  the first Start tap offers it once (see Focus), never both.
- Copy: no exclamation marks, no em-dashes, no "Let's get started".
- Logic in `useOnboarding` (`src/hooks/container/onboarding/`), page in `src/screens/onboarding/`.

**Session complete (modal)**: summary line, today's progress, three actions:
*Start break* (primary) · *Skip break* · *Done for now*. The "end" moment.

**Settings**: inset-grouped list: Timer (durations, rounds before long break,
auto-start next), Sounds, Notifications, Keep screen awake, Appearance (system/light/dark).

**Copy rules:** no em-dashes in UI strings, no exclamation voice, no "Welcome back".

---

## 6. Feature scope

**v1 (this plan)**
- Pomodoro timer: focus / short break / long break, rounds before long break, pause, resume, skip, reset.
- Accurate in background: end time stored, local notification at the end, state restored on return.
- Tasks: create, edit, delete, complete; estimated vs completed pomodoros; attach a task to a session.
- Session history and stats: today's focus time, 7-day chart, today's sessions.
- Settings: durations, rounds, auto-start next phase, sounds, notifications, keep screen awake, appearance.
- Haptics, end chime, quiet mode while running, light/dark, reduced motion.

**v2 (later, needs a development build)**
- iOS Live Activity + home-screen widget with the countdown (`expo-widgets`).
- Focus streaks and longer stats ranges (30 days, per task).
- App/site blocking is **out of scope**: it needs Screen Time / Usage Access native APIs
  and store review justification.

---

## 7. Technical architecture

| Concern | Approach | Package (install with `npx expo install`) |
|---|---|---|
| Timer correctness | Store `{phase, round, startedAt, endsAt, pausedRemainingMs}`; remaining = `endsAt - Date.now()`. Never count ticks (JS timers stop in background). Recompute on `AppState` → active. | none |
| End-of-session alert | Local notification with a `DATE` trigger at `endsAt`; cancel/reschedule on pause/skip. | `expo-notifications` |
| Notification permission | Primed at moment of intent: inline prompt on the first Start tap, never on mount. | (same) |
| Persistence (fully offline) | All data on device in one `expo-sqlite` database: tables `tasks`, `sessions`; settings and the running timer snapshot in `expo-sqlite/kv-store`, so a killed app resumes correctly. Schema versioned with `PRAGMA user_version` migrations. No network, no sync, no TanStack Query: repos are plain async functions called from container hooks. | `expo-sqlite` |
| Screen awake | `useKeepAwake` on Focus while running, behind a setting. | `expo-keep-awake` |
| Haptics | Vocabulary in §4. | `expo-haptics` |
| Sounds | End chime in foreground. | `expo-audio` |
| Progress ring | SVG circle, `strokeDashoffset` driven by a Reanimated shared value. | `react-native-svg` |
| Shared state | `TimerProvider` (fast-changing) and `SettingsProvider` (slow) React contexts. No extra state library. | none |
| Tests | Pure timer engine and repos unit-tested. | `jest-expo`, `jest` |

All APIs above must be checked against the SDK 58 docs at build time (AGENTS.md).

### Code structure (AGENTS.md "Component Structure" + `component-structure` skill)

Routes stay thin: each file in `src/app/` only re-exports a page. Pages are UI only,
logic lives in container hooks, pure logic and data access live in services.

```
src/app/                                  routes only
  _layout.tsx                             Stack + providers
  (tabs)/_layout.tsx                      expo-router Tabs + tab-bar component: Focus · Tasks · Stats
  (tabs)/index.tsx · tasks.tsx · stats.tsx
  task/[id].tsx · task/new.tsx · task-picker.tsx · session-complete.tsx
  settings/index.tsx · timer.tsx · sounds.tsx

src/screens/<page>/<page>.page.tsx + <page>.styles.ts
  focus · tasks · task-detail · task-new · task-picker · session-complete
  stats · settings · settings-timer · settings-sounds

src/hooks/container/<feature>/use<Feature>.ts
  timer/useFocus · tasks/useTasks · tasks/useTaskDetail · tasks/useNewTask
  tasks/useTaskPicker · session/useSessionComplete · stats/useStats
  settings/useSettings · settings/useTimerSettings · settings/useSoundSettings

src/components/<component>/<component>.tsx + <component>.styles.ts
  focus-dial · pill-button · task-row · week-chart · settings-row

src/providers/        timer-provider.tsx · settings-provider.tsx
src/services/
  timer/engine.ts             pure: phase transitions, remaining time, next phase
  db/client.ts · db/migrations.ts
  tasks/tasks.repo.ts · sessions/sessions.repo.ts · settings/settings.store.ts
  notifications/notifications.ts · sounds/sounds.ts
src/constants/theme.ts       tokens (§4)
```

### Components (built, phase 0)

Every component follows `component-structure`: `src/components/<name>/<name>.tsx` (UI only) +
`<name>.styles.ts`; logic in `src/hooks/container/<name>/use<Name>.ts`; haptics in
`src/services/haptics/haptics.ts` (one `triggerHaptic(kind)` for the §4 vocabulary).

| Component | Purpose | Used by |
|---|---|---|
| `text` | Owns the type scale (`type`) plus semantic `variant` presets; `timer` is tabular, bounded at 1.2x | everything |
| `themed-view` | View with a theme color background | everything |
| `button` | Pill button. Variants `primary` (accent), `secondary`, `outline`, `plain`, `destructive`; sizes `md` (44pt) / `lg` (Start/Pause); `fullWidth`; spring press, optional haptic | Start / Pause / Skip, empty states, modals |
| `icon` | One Ionicons glyph from the `Icons` map, themed color, same on every platform | icon-button, list-row, tab bar |
| `icon-button` | 44pt icon-only button, required `accessibilityLabel` | settings gear, add task, close, stepper |
| `progress-ring` | SVG ring driven by a Reanimated `SharedValue` (UI thread); accent ↔ accentMuted cross-fade for focus/break; reduced-motion aware | Focus dial |
| `list-row` | 44pt+ row: title, subtitle, value, trailing slot, chevron; press highlight + Android ripple | settings, tasks, task picker, today's sessions |
| `list-section` | Inset-grouped section with caption header/footer and hairline separators (no cards) | settings, task detail |
| `stepper` | − value + control with clamping and selection haptic | timer durations, rounds, task estimate |
| `pomodoro-dots` | `●●○○` estimate vs done, accessible as "2 of 4 pomodoros done" | task rows, Focus caption |
| `empty-state` | Centered title, message, optional action | Tasks, Stats |
| `confirm-dialog` | Custom confirm modal (fade, dimmed `overlay` token, Cancel + destructive action, backdrop / Android back cancel). Replaces `Alert.alert` so it looks the same on both platforms | delete task, discard unsaved new task |

Shared hooks: `usePressable` (press scale + haptic), `useProgressRing`, `useStepper`.

Still to build with their screens: `tab-bar` (JS Tabs `tabBar`), `screen-header`, `sheet` (own modal/sheet container), `switch-row` (own switch, same on both platforms), `focus-dial` (ring + countdown composition), `task-row`,
`week-chart` (dataviz skill), the session-complete summary.

### Data model

```
tasks     id · title · estimate (pomodoros) · completed_at · created_at
sessions  id · task_id (nullable) · phase · started_at · ended_at · duration_ms · completed (bool)
settings  kv: focusMin 25 · shortBreakMin 5 · longBreakMin 15 · roundsBeforeLong 4 · dailyGoal 4
              autoStartBreaks · autoStartFocus · sound · keepAwake · appearance
              onboardingCompleted · notificationsPrimed
```

Things to verify on device: Android notification timing for DATE triggers, the Geist Light
countdown on low-density screens, Geist tabular figures in the countdown, tab bar at 1.3x font scale, timer resume after the app is killed.

---

## 8. Build phases

| Phase | Deliverable | Skill |
|---|---|---|
| 0 | ✅ Tokens in `theme.ts`, icon map, base components (§7) | mobile-design-system, mobile-taste |
| 1 | Route scaffold: `(onboarding)` + `Stack.Protected`, tabs + `tab-bar`, `screen-header`, `sheet` routes, empty pages; delete `screens/landing` | mobile-nav-plan, component-structure |
| 2 | Jest setup; timer engine, SQLite client + migrations, repos, kv settings store, with unit tests | none |
| 3 | Onboarding page + `useOnboarding`, `switch-row`, permission priming | mobile-taste |
| 4 | Providers + `useFocus`; Focus page + focus dial, quiet mode, haptics, keep awake | mobile-taste |
| 5 | Tasks tab, task detail, new task modal, task-picker sheet | mobile-taste |
| 6 | Session-complete modal, notifications (primed), sounds | mobile-taste |
| 7 | Stats tab | mobile-taste, dataviz |
| 8 | Settings pages | mobile-taste |
| 9 | Audit: tells grep, rubric, Design Score; fix findings; device checks | mobile-design-review |
| 10 | (v2) Live Activity / widget, dev build via EAS | none |

Each phase ends with `npx expo lint` and `npx tsc --noEmit` passing.

---

## 9. Open decisions (need your call; defaults are already applied)

1. **Accent:** muted terracotta (proposed) or something else entirely (e.g. sage green)?
2. **Text color:** OK to move light-mode `text` from `#000000` to near-black `#111113`?
3. **Tasks in v1?** Keep the Tasks tab, or ship timer + stats only first (then 2 tabs, which
   means no tab bar: Focus with Stats pushed from the header)?
4. **Risks:** accept all three (OLED black, quiet mode, light countdown), or swap any for the SAFE version?
