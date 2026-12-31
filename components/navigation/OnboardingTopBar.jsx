import * as Haptics from "expo-haptics";
import { Image } from "expo-image";
import { router } from "expo-router";
import { Pressable, Text, useColorScheme, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { ProgressBar } from "../ui/ProgressBar";

export const OnboardingTopBar = ({
  onSkip,
  onBack,
  progress,
  addSkip = true,
}) => {
  const insets = useSafeAreaInsets();
  const theme = useColorScheme();

  return (
    <View
      className="flex-row px-6 items-center absolute left-0 right-0 z-10 justify-between gap-9"
      style={{ top: insets.top + 32 }}
    >
      <Pressable
        onPress={() => {
          Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
          onBack ? onBack() : router.back();
        }}
        hitSlop={10}
        accessibilityRole="button"
        accessibilityLabel="Back"
        className="w-[35px]"
      >
        <Image
          source={require("../../assets/icons/back.svg")}
          style={{ width: 24, height: 24 }}
          tintColor={theme === "dark" ? "#f6f2f4" : "#302a2d"}
        />
      </Pressable>
      {progress !== undefined && (
        <View className="flex-1">
          <ProgressBar progress={progress} />
        </View>
      )}

      {addSkip ? (
        <Pressable
          onPress={() => router.push("/setup")}
          className={`transition-opacity opacity-100 active:opacity-60 ease-out duration-press w-[35px]`}
          hitSlop={11}
        >
          <Text className="font-label text-[17px] leading-[22px] text-ink">
            Skip
          </Text>
        </Pressable>
      ) : (
        <View className="w-[35px]" />
      )}
    </View>
  );
};
