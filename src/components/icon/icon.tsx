import Ionicons from '@expo/vector-icons/Ionicons';

import { IconSize, Icons, type IconKey } from '@/constants/icons';
import type { ThemeColor } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

type IconProps = {
  name: IconKey;
  size?: keyof typeof IconSize;
  color?: ThemeColor;
};

export function Icon({ name, size = 'md', color = 'text' }: IconProps) {
  const theme = useTheme();

  return <Ionicons name={Icons[name]} size={IconSize[size]} color={theme[color]} accessible={false} />;
}
