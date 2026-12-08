import type { SymbolViewProps } from 'expo-symbols';

type IconName = SymbolViewProps['name'];

export const Icons = {
  settings: { ios: 'gearshape', android: 'settings', web: 'settings' },
  add: { ios: 'plus', android: 'add', web: 'add' },
  remove: { ios: 'minus', android: 'remove', web: 'remove' },
  close: { ios: 'xmark', android: 'close', web: 'close' },
  check: { ios: 'checkmark', android: 'check', web: 'check' },
  chevronRight: { ios: 'chevron.right', android: 'chevron_right', web: 'chevron_right' },
  chevronDown: { ios: 'chevron.down', android: 'expand_more', web: 'expand_more' },
} satisfies Record<string, IconName>;

export type IconKey = keyof typeof Icons;

export const IconSize = {
  sm: 14,
  md: 20,
} as const;
