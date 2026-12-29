import { Pressable, View, Text, useColorScheme } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { router } from "expo-router";
import { Image } from "expo-image";
import * as Haptics from "expo-haptics"

export const OnboardingTopBar = ({ onSkip }) => {
  const insets = useSafeAreaInsets();
  const theme = useColorScheme();
  return (
    <View
      className="flex-row pr-6 pl-4 items-center absolute left-0 right-0 z-10 justify-between mt-5"
      style={{ top: insets.top }}
    >
      <Pressable
        onPress={() => {
          Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
          router.back();
        }}
        hitSlop={10}
        accessibilityRole="button"
        accessibilityLabel="Back"
      >
        <Image
          source={require("../../assets/icons/back.svg")}
          style={{ width: 24, height: 24 }}
          tintColor={theme === "dark" ? "#f6f2f4" : "#302a2d"}
        />
      </Pressable>
      <Pressable
        onPress={onSkip}
        className="transition-opacity opacity-100 active:opacity-60 ease-out duration-[120ms]"
      >
        <Text className="font-label text-[17px] leading-[22px] text-ink">
          Skip
        </Text>
      </Pressable>
    </View>
  );
};
