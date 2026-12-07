# MOBILE-DESIGN.md: Pomodoro & Focus App

> **Status: PROPOSED (2026-12-07), awaiting approval.** Nothing below is built yet.
> Once approved, this file is the design source of truth: every skill (mobile-taste,
> mobile-design-system, mobile-design-review…) reads it before any UI decision.
> Styling rule (see AGENTS.md): React Native `StyleSheet` only, tokens in
> `src/constants/theme.ts`, no NativeWind/Tailwind.

Stack (detected): Expo SDK 58 · Expo Router (NativeTabs) · React 19 / RN 0.88 ·
Reanimated 4 + Gesture Handler · expo-symbols · expo-image · React Compiler on ·
typed routes on.

---

## 1. App Read (mobile-taste §0)

```
APP READ: productivity / wellbeing utility for students and knowledge workers,
          calm "quiet instrument" language, leaning StyleSheet + theme.ts tokens + native chrome.
platforms: iOS first-class · Android first-class · web best-effort
posture:   unified-brand (one look, native tab bar + headers underneath)
offline:   N/A - local-first, no network layer, no accounts in v1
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
| `DESIGN_EXPRESSION` | **5** | Branded content (the dial, the accent, type), native chrome (NativeTabs, native headers). Chrome lags content. |
| `MOTION_INTENSITY` | **4** | Motion is motivated only by time passing (ring progress) and state change (focus → break). Reduced motion honored. |
| `VISUAL_DENSITY` | **3** | Airy. The timer screen is nearly empty on purpose; Stats is the densest screen and still moderate. |

**Signature element (1 per screen budget):** the **focus dial** on the Focus screen,
a thin progress ring around a large tabular-figure countdown. Every other screen
stays quiet.

---

## 2. Jobs to be done → containers (mobile-nav-plan)

| # | Job | Frequency | Container (decision-tree step) |
|---|---|---|---|
| 1 | Start / pause / skip a focus session | many times a day | **Tab root** (step 1): Focus |
| 2 | Choose what I'm working on before starting | most sessions | **Bottom sheet** (step 4): parent timer must stay visible, < 1 screen, no internal nav |
| 3 | Manage my task list (add, estimate pomodoros, complete) | daily | **Tab root** (step 1): Tasks |
| 4 | See a task's sessions / edit it | occasional | **Push** (step 2): `task/[id]` |
| 5 | Add a task | daily | **Modal** (step 3): self-contained create task |
| 6 | Review today / this week | daily, end of day | **Tab root** (step 1): Stats |
| 7 | Session finished: what now? (break / next / done) | every session | **Modal** (step 3), pageSheet, explicit close |
| 8 | Change durations, sounds, notifications | rare | **Push** from a gear in the Focus header (step 2); never a tab |

---

## 3. Nav Read

```
NAV READ
platforms: iOS + Android (web: best-effort)
tabs (3): Focus · Tasks · Stats
src/app/
  _layout.tsx                    root Stack: (tabs) + modals; ThemeProvider; GestureHandlerRootView
  (tabs)/
    _layout.tsx                  NativeTabs (existing AppTabs component, re-pointed)
    index        Focus           → push settings · opens sheet task-picker · auto-opens session-complete
    tasks        Tasks           → push task/[id]
    stats        Stats           (no drill-down in v1)
  task/[id]                      push; task detail + edit inline
  task/new                       modal (pageSheet), Cancel + Save, 1 step
  settings/index                 push; grouped list
  settings/timer                 push; focus / short break / long break / rounds
  settings/sounds                push; end chime, tick, volume
  task-picker                    formSheet (detents: medium, large) from Focus
  session-complete               modal (pageSheet), explicit Close; actions: Start break · Skip break · Done
entry points: settings ← gear (Focus header right) · task/new ← + (Tasks header right)
              task-picker ← tap the task label under the dial
sheets: task-picker
deep links: mobileapp://task/:id · mobileapp://focus (opened from the end-of-session notification)
android back: default pop everywhere; task/new confirms discard only when fields are dirty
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
- **No onboarding route group:** the app opens straight onto Focus with 25/5/15
  defaults. Value-first; zero slides. No `(auth)` group because there are no accounts.

**Diff vs current template (never-change-silently list):**
- Tab `index` "Home" → "Focus" (same route, new label/icon)
- Tab `explore` **removed**, replaced by `tasks` (route rename) and new `stats`
- Root `_layout.tsx` changes from rendering `AppTabs` directly to a Stack that
  contains `(tabs)` + modals (needed for modals over the tab bar)
- Template content (`explore.tsx`, `hint-row`, `web-badge`, `collapsible`,
  Expo logo splash overlay) will be removed. Nothing user-facing depends on it yet.

---

## 4. Design System proposal (mobile-design-system)

All values go into `src/constants/theme.ts`, extending what is there. **Existing
token names are kept** (`text`, `background`, `backgroundElement`,
`backgroundSelected`, `textSecondary`, `Spacing.*`, `Fonts`).

### SAFE choices (and why safe is right here)
A focus app should disappear. Safe defaults keep attention on the number.
- **System fonts** (SF Pro / Roboto) via existing `Fonts.sans`. No custom font.
- **Native chrome:** NativeTabs + native stack headers, unchanged.
- **One cool gray family:** the existing slate-like ramp already in theme.ts.
- **Spacing:** existing `Spacing` scale (4/8/16/24/32/64). Screen padding locked at **20**.
- **Icons:** one family, `expo-symbols` (already installed). *To verify at build
  time:* its Android support in SDK 58; if insufficient, switch the whole app to
  one `@expo/vector-icons` set, never mix.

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

### Type scale (new `Type` export): max 4 sizes, 2 weights

| Role | Size / line | Weight | Notes |
|---|---|---|---|
| `display` | 80 / 88 | 300 | Countdown only. `fontVariant: ['tabular-nums']` so digits don't jiggle. `maxFontSizeMultiplier: 1.2`. |
| `title` | 22 / 28 | 600 | Section headers, sheet titles |
| `body` | 16 / 24 | 400 | Everything else. Unbounded Dynamic Type. |
| `caption` | 13 / 18 | 400 | Labels, stat units |

`ThemedText` keeps its existing `type` variants; new screens use the new scale and
the old template variants retire with the template screens.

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
RISK: Light-weight (300) 80pt countdown instead of the usual bold timer
gain: calm, instrument-like; distinct from every red bold Pomodoro clone
cost: thin weight can render poorly on some Android devices; fallback to 400 on Android if it looks weak on device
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
 │  Focus     Tasks    Stats │  NativeTabs
 └───────────────────────────┘
```
- First thing noticed: the number. Primary action in the bottom third.
- Idle state: duration shown (25:00), Start button, "No task" label that is still tappable.

**Tasks**: plain list (FlatList), each row = title, `●●○○` pomodoro estimate vs done,
swipe to complete. Empty state centered: one line + "Add a task" button.

**Stats**: one hero metric ("2 h 10 m focused today"), a 7-day bar chart
(today's bar in accent, other days in `backgroundElement`), then a short list
of today's sessions. No stat-triplet dashboard. Empty state: "Your first session
will show up here."

**Session complete (modal)**: summary line, today's progress, three actions:
*Start break* (primary) · *Skip break* · *Done for now*. The "end" moment.

**Settings**: inset-grouped list: Timer (durations, rounds before long break,
auto-start next), Sounds, Notifications, Keep screen awake, Appearance (system/light/dark).

**Copy rules:** no em-dashes in UI strings, no exclamation voice, no "Welcome back".

---

## 6. Technical architecture

| Concern | Approach | Package (install with `npx expo install`) |
|---|---|---|
| Timer correctness | Store `{phase, startedAt, endsAt, pausedRemainingMs}`; remaining = `endsAt - Date.now()`. Never count ticks (JS timers stop in background). Recompute on `AppState` → active. | none |
| End-of-session alert | Local notification with a `DATE` trigger at `endsAt`; cancel/reschedule on pause/skip. Local notifications work in Expo Go. | `expo-notifications` |
| Notification permission | **Primed at moment of intent:** inline prompt on the first Start tap ("Get a ping when time's up?"), never on mount. | (same) |
| Persistence | SQLite tables `tasks`, `sessions`; settings in `expo-sqlite/kv-store` (sync API). | `expo-sqlite` |
| Screen awake | `useKeepAwake` on Focus while running, behind a setting. | `expo-keep-awake` |
| Haptics | Vocabulary above. | `expo-haptics` |
| Sounds | End chime in foreground. | `expo-audio` |
| Progress ring | SVG circle, `strokeDashoffset` driven by a Reanimated shared value. | `react-native-svg` |
| State | Two React contexts split by change rate: `TimerContext` (fast) and `SettingsContext` (slow). No extra state library. | none |
| Later (v2) | iOS Live Activity + home-screen widget showing the countdown. Needs a dev build. | `expo-widgets` |

Folder layout (non-route code stays out of `src/app/`):
```
src/features/timer/     engine.ts (pure), timer-context.tsx, use-timer.ts
src/features/tasks/     repo.ts, tasks-context.tsx
src/features/stats/     queries.ts
src/db/                 client.ts, migrations.ts
src/components/         focus-dial.tsx, pill-button.tsx, task-row.tsx, ...
```

Things to verify on device: Android notification timing accuracy for DATE triggers,
the 300-weight countdown on Android, NativeTabs with 1.3x font scale.

---

## 7. Build phases, with the skill used for each

| Phase | Deliverable | Skill |
|---|---|---|
| 0 | Approve this file; write tokens into `theme.ts` + extend `useTheme()` | mobile-design-system |
| 1 | Route scaffold: empty screens + layouts matching the Nav Read; remove template screens | mobile-nav-plan (scaffold) |
| 2 | Timer engine + SQLite + settings store (pure logic first, with tests) | none (plain code) |
| 3 | Focus screen + focus dial (signature), quiet mode, haptics | mobile-taste |
| 4 | Tasks tab, task/[id], task/new modal, task-picker sheet | mobile-taste |
| 5 | Session-complete modal + notifications (primed) + sounds | mobile-taste |
| 6 | Stats tab | mobile-taste (+ dataviz for the chart) |
| 7 | Settings screens | mobile-taste |
| 8 | Full audit: tells grep, rubric, Design Score; fix findings; device checks | mobile-design-review |
| 9 | (v2) Live Activity / widget, dev build via EAS | none |

`mobile-redesign-screen` / `mobile-redesign-app` are not used now (they upgrade
existing UI). They become useful after v1 ships.

Each phase ends with `npx expo lint` and `npx tsc --noEmit` passing.

---

## 8. Open decisions (need your call)

1. **Accent:** muted terracotta (proposed) or something else entirely (e.g. sage green)?
2. **Text color:** OK to move light-mode `text` from `#000000` to near-black `#111113`?
3. **Tasks in v1?** Keep the Tasks tab, or ship timer + stats only first (then 2 tabs, which
   means no tab bar: Focus with Stats pushed from the header)?
4. **Risks:** accept all three (OLED black, quiet mode, light countdown), or swap any for the SAFE version?
