import {
  Geist_100Thin,
  Geist_300Light,
  Geist_400Regular,
  Geist_500Medium,
  Geist_600SemiBold,
  Geist_700Bold,
} from '@expo-google-fonts/geist';
import {
  GeistMono_300Light,
  GeistMono_400Regular,
  GeistMono_500Medium,
  GeistMono_600SemiBold,
  GeistMono_700Bold,
} from '@expo-google-fonts/geist-mono';
import {
  NotoSerifGeorgian_300Light,
  NotoSerifGeorgian_400Regular,
  NotoSerifGeorgian_500Medium,
  NotoSerifGeorgian_600SemiBold,
  NotoSerifGeorgian_700Bold,
} from '@expo-google-fonts/noto-serif-georgian';
import { useFonts } from 'expo-font';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';

export function useAppFonts() {
  const [loaded, error] = useFonts({
    Geist_100Thin,
    Geist_300Light,
    Geist_400Regular,
    Geist_500Medium,
    Geist_600SemiBold,
    Geist_700Bold,
    GeistMono_300Light,
    GeistMono_400Regular,
    GeistMono_500Medium,
    GeistMono_600SemiBold,
    GeistMono_700Bold,
    NotoSerifGeorgian_300Light,
    NotoSerifGeorgian_400Regular,
    NotoSerifGeorgian_500Medium,
    NotoSerifGeorgian_600SemiBold,
    NotoSerifGeorgian_700Bold,
  });
  const ready = loaded || Boolean(error);

  useEffect(() => {
    if (ready) SplashScreen.hideAsync();
  }, [ready]);

  return ready;
}
