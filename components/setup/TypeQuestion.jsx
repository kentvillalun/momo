import { Text, View } from "react-native";
import Animated, {
  FadeInDown,
  FadeInLeft,
  FadeOutLeft,
} from "react-native-reanimated";
import { useOnboarding } from "../../context/OnboardingContext";
import { TypeCard } from "../ui/TypeCard";

export const TypeQuestion = ({ goingBack }) => {
  const { type, setType, setName } = useOnboarding();

  const chooseType = (nextType) => {
    if (nextType !== type) setName(null);
    setType(nextType);
  };
  return (
    <Animated.View
      className="flex-1 gap-8"
      entering={goingBack ? FadeInLeft.duration(250).delay(150) : undefined}
      exiting={FadeOutLeft.duration(150)}
    >
      <Animated.View
        className="px-6 gap-2"
        entering={goingBack ? undefined : FadeInDown.duration(300).delay(600)}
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
        entering={goingBack ? undefined : FadeInDown.duration(300).delay(750)}
      >
        <View className="flex-row gap-3 px-6">
          <TypeCard
            jar={"vitamins"}
            onPress={() => chooseType("vitamins")}
            selected={type === "vitamins"}
          />
          <TypeCard
            jar={"medicine"}
            onPress={() => chooseType("medicine")}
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
