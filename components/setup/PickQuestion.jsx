import { Text, View } from "react-native";
import Animated, { FadeInRight, FadeOutLeft } from "react-native-reanimated";
import { useOnboarding } from "../../context/OnboardingContext";
import { TypeCard } from "../ui/TypeCard";

export const PickQuestion = () => {
  const { type, setType } = useOnboarding();

  return (
    <Animated.View
      className="flex-1 gap-8"
      exiting={FadeOutLeft.duration(150)}
      entering={FadeInRight.duration(250).delay(150)}
    >
      <Animated.View className="px-6 gap-2">
        <Text className="font-title text-[34px] leading-[41px] text-ink">
          Which one{"\n"}do you take?
        </Text>
      </Animated.View>

      <Animated.View className="flex-1 gap-6">
        <View className="flex-row gap-3 px-6">
          <TypeCard
            jar={"vitamins"}
            onPress={() => setType("vitamins")}
            selected={type === "vitamins"}
          />
          <TypeCard
            jar={"medicine"}
            onPress={() => setType("medicine")}
            selected={type === "medicine"}
          />
        </View>

        <Text className="text-muted font-body text-[13px] leading-[18px] text-center">
          This stays on your phone
        </Text>
      </Animated.View>
    </Animated.View>
  );
};
