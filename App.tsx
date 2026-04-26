import { StatusBar } from 'expo-status-bar';
import {
  useFonts,
  Poppins_400Regular,
  Poppins_500Medium,
  Poppins_600SemiBold,
  Poppins_700Bold,
  Poppins_800ExtraBold,
} from '@expo-google-fonts/poppins';
import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, TextInput } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AuthProvider } from './src/context/AuthContext';
import AppNavigator from './src/navigation/AppNavigator';
import SplashScreen from './src/screens/SplashScreen';

const weightToFont: Record<string, string> = {
  normal: 'Poppins_400Regular',
  '400': 'Poppins_400Regular',
  '500': 'Poppins_500Medium',
  '600': 'Poppins_600SemiBold',
  '700': 'Poppins_700Bold',
  bold: 'Poppins_700Bold',
  '800': 'Poppins_800ExtraBold',
  '900': 'Poppins_800ExtraBold',
};

function applyFontFamily(style: any): any {
  const flat = StyleSheet.flatten(style) || {};
  if (flat.fontFamily) return style;
  const weight = flat.fontWeight != null ? String(flat.fontWeight) : '400';
  const fontFamily = weightToFont[weight] || 'Poppins_400Regular';
  return [style, { fontFamily }];
}

let fontPatched = false;
function patchFonts() {
  if (fontPatched) return;
  fontPatched = true;
  const origTextRender = (Text as any).render;
  (Text as any).render = function (...args: any[]) {
    const element = origTextRender.apply(this, args);
    return React.cloneElement(element, {
      style: applyFontFamily(element.props.style),
    });
  };
  const TIDefault = (TextInput as any).defaultProps || {};
  (TextInput as any).defaultProps = {
    ...TIDefault,
    style: [TIDefault.style, { fontFamily: 'Poppins_400Regular' }],
  };
}

export default function App() {
  const [fontsLoaded] = useFonts({
    Poppins_400Regular,
    Poppins_500Medium,
    Poppins_600SemiBold,
    Poppins_700Bold,
    Poppins_800ExtraBold,
  });

  const [splashDone, setSplashDone] = useState(false);

  useEffect(() => {
    if (fontsLoaded) patchFonts();
  }, [fontsLoaded]);

  const ready = fontsLoaded && splashDone;

  return (
    <SafeAreaProvider>
      <StatusBar style="light" />
      {ready ? (
        <AuthProvider>
          <AppNavigator />
        </AuthProvider>
      ) : (
        <SplashScreen onFinish={() => setSplashDone(true)} fontsReady={fontsLoaded} />
      )}
    </SafeAreaProvider>
  );
}
