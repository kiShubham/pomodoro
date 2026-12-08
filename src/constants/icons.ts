import type Ionicons from '@expo/vector-icons/Ionicons';
import type { ComponentProps } from 'react';

type IconName = ComponentProps<typeof Ionicons>['name'];

export const Icons = {
  settings: 'settings-outline',
  add: 'add',
  remove: 'remove',
  close: 'close',
  check: 'checkmark',
  chevronRight: 'chevron-forward',
  chevronDown: 'chevron-down',
} satisfies Record<string, IconName>;

export type IconKey = keyof typeof Icons;

export const IconSize = {
  sm: 14,
  md: 20,
} as const;
