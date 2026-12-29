import { Stack } from "expo-router";
import "../global.css";
import { useFonts } from "expo-font";

export default function RootLayout() {
  const [loaded, error] = useFonts({
    "Allo-SemiBold": require("../assets/fonts/Allo-SemiBold.otf"),
    "Allo-Regular": require("../assets/fonts/Allo-Regular.otf"),
    "Nunito-ExtraBold": require("../assets/fonts/Nunito-ExtraBold.ttf"),
  });

  if (!loaded && !error) return null;

  return (
    <Stack
      screenOptions={{
        headerShown: false,
        animation: "fade",
        animationDuration: 250,
      }}
    />
  );
}
