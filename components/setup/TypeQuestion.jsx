import { Text, View } from "react-native";
import Animated, { FadeInDown, FadeOutLeft } from "react-native-reanimated";
import { useOnboarding } from "../../context/OnboardingContext";
import { TypeCard } from "../ui/TypeCard";

export const TypeQuestion = () => {
  const { type, setType } = useOnboarding();

  return (
    <Animated.View className="flex-1 gap-8" exiting={FadeOutLeft.duration(150)}>
      <Animated.View
        className="px-6 gap-2"
        entering={FadeInDown.duration(300).delay(600)}
      >
        <Text className="font-title text-[34px] leading-[41px] text-ink">
          What do you{"\n"}already take?
        </Text>
        <Text className="font-body text-[17px] leading-[22px] text-muted">
          Start with one. You can add more later.
        </Text>
      </Animated.View>

      <Animated.View
        className="flex-1 gap-6"
        entering={FadeInDown.duration(300).delay(750)}
      >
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
