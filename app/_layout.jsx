import { useFonts } from "expo-font";
import { Stack } from "expo-router";
import { useColorScheme } from "react-native";
import { OnboardingProvider } from "../context/OnboardingContext";
import "../global.css";

export const unstable_settings = {
  anchor: "(onboarding)/index",
}

export default function RootLayout() {
  const theme = useColorScheme();
  const [loaded, error] = useFonts({
    "Allo-SemiBold": require("../assets/fonts/Allo-SemiBold.otf"),
    "Allo-Regular": require("../assets/fonts/Allo-Regular.otf"),
    "Nunito-ExtraBold": require("../assets/fonts/Nunito-ExtraBold.ttf"),
  });

  if (!loaded && !error) return null;

  return (
    <OnboardingProvider>
      <Stack
        screenOptions={{
          headerShown: false,
          animation: "fade",
          animationDuration: 250,
          contentStyle: {
            backgroundColor: theme === "dark" ? "#302a2d" : "#fafafa",
          },
        }}
      />
    </OnboardingProvider>
  );
}
