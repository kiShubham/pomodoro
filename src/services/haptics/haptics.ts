import * as Haptics from 'expo-haptics';
import { Platform } from 'react-native';

export type HapticKind = 'none' | 'selection' | 'light' | 'success';

const isSupported = Platform.OS !== 'web';

export function triggerHaptic(kind: HapticKind) {
  if (!isSupported || kind === 'none') return;

  if (kind === 'selection') {
    Haptics.selectionAsync();
    return;
  }
  if (kind === 'light') {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    return;
  }
  Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
}
