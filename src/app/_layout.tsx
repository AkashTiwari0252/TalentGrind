import React from 'react';
import { Slot } from 'expo-router';
import { ThemeProvider as CustomThemeProvider } from '../context/ThemeContext';
import { AnimatedSplashOverlay } from '@/components/animated-icon';

export default function RootLayout() {
  return (
    <CustomThemeProvider>
      <AnimatedSplashOverlay />
      <Slot />
    </CustomThemeProvider>
  );
}
