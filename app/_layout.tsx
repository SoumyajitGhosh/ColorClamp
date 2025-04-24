import React, { useEffect } from "react";
import { Stack } from "expo-router";
import { useFonts } from "expo-font";
import { StatusBar } from "react-native";
import * as SplashScreen from "expo-splash-screen";

// Prevent the splash screen from autohiding
SplashScreen.preventAutoHideAsync().catch(console.warn);

export default function RootLayout() {
  const [fontsLoaded, error] = useFonts({
    dogbyte: require("../assets/fonts/dogbyte.otf"), // Adjust path if needed
  });

  useEffect(() => {
    if (fontsLoaded || error) {
      SplashScreen.hideAsync().catch(console.warn);
    }
  }, [fontsLoaded, error]);

  if (!fontsLoaded && !error) {
    // While fonts are loading and there's no error, keep the splash screen visible
    return null;
  }

  return (
    <>
      <StatusBar barStyle="dark-content" />
      <Stack screenOptions={{ headerShown: false }} />
    </>
  );
}
